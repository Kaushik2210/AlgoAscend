import { defineTopics } from "./define.ts";

export const numberTheoreticTransform = defineTopics([
  {
    "id": "number-theoretic-transform",
    "stage": 13,
    "title": "Number-theoretic transforms and exact convolution",
    "objective": "Multiply polynomials using roots of unity in a finite field.",
    "prerequisites": "Modular inverses, binary exponentiation and polynomial coefficients.",
    "analogy": "Translate coefficient lists into synchronized measurements, multiply each pair of measurements, then translate back.",
    "explanation": "The NTT uses the Fourier butterfly structure with modular arithmetic. Under prime p=998244353, the primitive root 3 gives a root of order w by raising it to (p−1)/w for every supported power-of-two width w. Zero-pad the coefficients, transform both lists, multiply pointwise, and use inverse roots plus multiplication by the inverse transform length. All arithmetic is exact modulo p.",
    "invariant": "After the width-w stage, each block contains the length-w transform of its bit-reversed input subsequence. The paired butterfly combines the two half transforms using a root of order w.",
    "pseudocode": "pad each input to a power of two at least n+m−1\nfor each transform: permute bit-reversed indices, then apply butterflies of widths 2,4,…\nmultiply transformed arrays pointwise\ninvert using inverse roots and inverse length; print first n+m−1 values",
    "time": "O(L log L) butterflies for padded length L, plus logarithmic modular exponentiations to build stage roots",
    "space": "O(L) for the two arrays",
    "trace": [
      [
        "A=1+2x, B=3+4x",
        "Their product has three coefficients. Pad both arrays to length four."
      ],
      [
        "Transform both lists",
        "Each bin is an evaluation at one fourth root of unity in the field."
      ],
      [
        "Multiply matching bins",
        "The new bins evaluate A×B at those same roots."
      ],
      [
        "Inverse transform gives [3,10,8,0]",
        "Discard the padding coefficient. The polynomial is 3+10x+8x²."
      ]
    ],
    "misconception": "The chosen transform length must divide p−1 so that the needed root exists. An arbitrary prime and width need not be compatible.",
    "debug": "Test length one, negative inputs, and a result whose coefficient exceeds the modulus.",
    "fill": "Why must the padded transform length be at least n+m−1?",
    "edgeCases": [
      "Length one has no butterfly stage.",
      "Negative coefficients are normalized into the field.",
      "Trailing zero coefficients are still part of the requested output."
    ],
    "revision": "What changes when the complex Fourier transform is replaced by a finite-field transform?",
    "further": "Use several compatible primes and the Chinese remainder theorem to recover larger integer coefficients.",
    "quiz": {
      "question": "How are two transformed polynomials combined before inversion?",
      "answers": [
        "Add corresponding bins",
        "Multiply corresponding bins",
        "Join the two arrays"
      ],
      "correct": 1,
      "feedback": "Each bin is a polynomial value at a fixed root, and product values multiply pointwise."
    },
    "practice": {
      "title": "Multiply two modular polynomials",
      "description": "Compute the coefficient convolution modulo 998244353.",
      "format": "Read n m, then one line of n coefficients and one line of m coefficients in ascending degree. Print n+m−1 normalized coefficients.",
      "constraints": "1 ≤ n,m ≤ 256 and |coefficient| ≤ 10⁶.",
      "input": "2 2\n1 2\n3 4\n",
      "output": "3 10 8\n",
      "hints": [
        "Use primitive root three with the specified modulus.",
        "Invert the root at each stage and normalize by the padded length."
      ]
    },
    code: {
      c: `#include <stdio.h>
#define MOD 998244353LL
static long long a[1024], b[1024];
static long long power(long long x,long long exponent){
    long long result=1;
    while(exponent){if(exponent&1) result=result*x%MOD;x=x*x%MOD;exponent>>=1;}
    return result;
}
static void transform(long long *values,int n,int inverse){
    for(int i=1,j=0;i<n;i++){
        int bit=n/2;
        while(j&bit){j^=bit;bit/=2;}
        j^=bit;
        if(i<j){long long saved=values[i];values[i]=values[j];values[j]=saved;}
    }
    for(int width=2;width<=n;width*=2){
        long long step=power(3,(MOD-1)/width);
        if(inverse) step=power(step,MOD-2);
        for(int start=0;start<n;start+=width){
            long long factor=1;
            for(int j=0;j<width/2;j++){
                int left=start+j,right=left+width/2;
                long long x=values[left],y=values[right]*factor%MOD;
                values[left]=(x+y)%MOD;
                values[right]=(x-y+MOD)%MOD;
                factor=factor*step%MOD;
            }
        }
    }
    if(inverse){
        long long scale=power(n,MOD-2);
        for(int i=0;i<n;i++) values[i]=values[i]*scale%MOD;
    }
}
int main(void){
    int n,m,size=1;
    if(scanf("%d%d",&n,&m)!=2) return 0;
    while(size<n+m-1) size*=2;
    for(int i=0;i<n;i++){scanf("%lld",&a[i]);a[i]=(a[i]%MOD+MOD)%MOD;}
    for(int i=0;i<m;i++){scanf("%lld",&b[i]);b[i]=(b[i]%MOD+MOD)%MOD;}
    transform(a,size,0);transform(b,size,0);
    for(int i=0;i<size;i++) a[i]=a[i]*b[i]%MOD;
    transform(a,size,1);
    for(int i=0;i<n+m-1;i++) printf("%s%lld",i?" ":"",a[i]);
    puts("");
    return 0;
}`,
      python: `MOD = 998244353

def transform(values, inverse):
    n = len(values)
    j = 0
    for i in range(1, n):
        bit = n // 2
        while j & bit:
            j ^= bit
            bit //= 2
        j ^= bit
        if i < j:
            values[i], values[j] = values[j], values[i]
    width = 2
    while width <= n:
        step = pow(3, (MOD - 1) // width, MOD)
        if inverse:
            step = pow(step, MOD - 2, MOD)
        for start in range(0, n, width):
            factor = 1
            for j in range(width // 2):
                left = start + j
                right = left + width // 2
                a, b = values[left], values[right] * factor % MOD
                values[left], values[right] = (a + b) % MOD, (a - b) % MOD
                factor = factor * step % MOD
        width *= 2
    if inverse:
        scale = pow(n, MOD - 2, MOD)
        for i in range(n):
            values[i] = values[i] * scale % MOD

n, m = map(int, input().split())
a = [int(x) % MOD for x in input().split()]
b = [int(x) % MOD for x in input().split()]
count = n + m - 1
size = 1 << (count - 1).bit_length()
a.extend([0] * (size - n))
b.extend([0] * (size - m))
transform(a, False)
transform(b, False)
a = [x * y % MOD for x, y in zip(a, b)]
transform(a, True)
print(*a[:count])`,
      java: `import java.util.Scanner;
import java.util.StringJoiner;
class Main {
    static final long MOD=998244353L;
    static long power(long x,long exponent){
        long result=1;
        while(exponent>0){if((exponent&1)!=0) result=result*x%MOD;x=x*x%MOD;exponent>>=1;}
        return result;
    }
    static void transform(long[] a,boolean inverse){
        int n=a.length;
        for(int i=1,j=0;i<n;i++){
            int bit=n/2;
            while((j&bit)!=0){j^=bit;bit/=2;}
            j^=bit;
            if(i<j){long saved=a[i];a[i]=a[j];a[j]=saved;}
        }
        for(int width=2;width<=n;width*=2){
            long step=power(3,(MOD-1)/width);
            if(inverse) step=power(step,MOD-2);
            for(int start=0;start<n;start+=width){
                long factor=1;
                for(int j=0;j<width/2;j++){
                    int left=start+j,right=left+width/2;
                    long x=a[left],y=a[right]*factor%MOD;
                    a[left]=(x+y)%MOD;a[right]=(x-y+MOD)%MOD;
                    factor=factor*step%MOD;
                }
            }
        }
        if(inverse){
            long scale=power(n,MOD-2);
            for(int i=0;i<n;i++) a[i]=a[i]*scale%MOD;
        }
    }
    public static void main(String[] args){
        var in=new Scanner(System.in);
        int n=in.nextInt(),m=in.nextInt(),size=1;
        while(size<n+m-1) size*=2;
        long[] a=new long[size],b=new long[size];
        for(int i=0;i<n;i++) a[i]=Math.floorMod(in.nextLong(),MOD);
        for(int i=0;i<m;i++) b[i]=Math.floorMod(in.nextLong(),MOD);
        transform(a,false);transform(b,false);
        for(int i=0;i<size;i++) a[i]=a[i]*b[i]%MOD;
        transform(a,true);
        var result=new StringJoiner(" ");
        for(int i=0;i<n+m-1;i++) result.add(Long.toString(a[i]));
        System.out.println(result);
    }
}`,
    },
  }
]);
