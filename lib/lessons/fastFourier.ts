import { defineTopics } from "./define.ts";

export const fastFourier = defineTopics([
  {
    "id": "fast-fourier-transform",
    "stage": 13,
    "title": "Fast Fourier transform for polynomial products",
    "objective": "Turn coefficient convolution into pointwise multiplication and invert the result.",
    "prerequisites": "Complex numbers, polynomial coefficients, and divide and conquer.",
    "analogy": "Represent two recipes by their measurements at the same sample points. Multiply corresponding measurements and recover the resulting recipe.",
    "explanation": "Evaluate each zero-padded polynomial at equally spaced complex roots of unity. The even and odd coefficients each form a half-size transform, and a butterfly combines them using a power of a root. Multiplying corresponding transformed values evaluates the product. Reverse the root direction and divide by the padded length to return to coefficients. Here integer coefficients are small enough to round safely. The C example lists stage roots for lengths up to 512 so it can run without extra linker flags.",
    "invariant": "For a transform of length w, each output is the original polynomial evaluated at one w-th root of unity. Even and odd evaluations combine into two outputs using opposite signs.",
    "pseudocode": "choose padded power-of-two length at least n+m−1\nFFT both coefficient sequences\nmultiply matching evaluations\ninverse FFT with conjugate roots and divide by length\nround the first n+m−1 real values",
    "time": "O(L log L) for padded length L",
    "space": "O(L) working space",
    "trace": [
      [
        "Multiply (1+2x) by (3+4x)",
        "The target degree is two. Pad to four coefficients."
      ],
      [
        "Evaluate at 1, i, −1 and −i",
        "Butterflies reuse half-size transforms to build these evaluations."
      ],
      [
        "Multiply each of the four evaluation pairs",
        "For example at x=1 the product is 3×7=21."
      ],
      [
        "Invert to get [3,10,8,0]",
        "Discard the padded zero and round any tiny floating-point error."
      ]
    ],
    "misconception": "A transform that is too short wraps high-degree terms into lower-degree positions.",
    "debug": "Check negative terms, a one-coefficient product, and maximum-sized constant inputs.",
    "fill": "How many actual output coefficients does a product of lengths n and m have?",
    "edgeCases": [
      "An all-zero input yields all-zero coefficients.",
      "Length one requires no butterfly.",
      "Round negative values symmetrically."
    ],
    "revision": "Why are repeated FFT stages faster than direct evaluation?",
    "further": "Compare this floating-point implementation with the exact number-theoretic transform.",
    "quiz": {
      "question": "What operation happens at each evaluation point before inversion?",
      "answers": [
        "Multiply the two values",
        "Add the two values",
        "Sort the coefficient arrays"
      ],
      "correct": 0,
      "feedback": "The value of the product at each point equals the product of the two values there."
    },
    "practice": {
      "title": "Multiply signed integer polynomials",
      "description": "Compute the ordinary coefficient convolution for two signed integer polynomials.",
      "format": "Read n m and two coefficient lines in ascending degree. Print n+m−1 product coefficients.",
      "constraints": "1 ≤ n,m ≤ 256 and |coefficient| ≤ 1000.",
      "input": "2 2\n1 2\n3 4\n",
      "output": "3 10 8\n",
      "hints": [
        "Zero-padding prevents wraparound.",
        "Divide by the transform length after inverse butterflies and round."
      ]
    },
    code: {
      c: `#include <stdio.h>
typedef struct { double re, im; } Complex;
static const double step_re[]={-1.000000000000000, 0, 0.7071067811865476, 0.9238795325112867, 0.9807852804032304, 0.9951847266721969, 0.9987954562051724, 0.9996988186962042, 0.9999247018391445};
static const double step_im[]={0, 1.000000000000000, 0.7071067811865475, 0.3826834323650898, 0.1950903220161282, 0.09801714032956060, 0.04906767432741801, 0.02454122852291229, 0.01227153828571993};
static Complex a[512],b[512];
static Complex multiply(Complex x,Complex y){
    Complex p={x.re*y.re-x.im*y.im,x.re*y.im+x.im*y.re};
    return p;
}
static void fft(Complex *values,int n,int inverse){
    for(int i=1,j=0;i<n;i++){
        int bit=n/2;
        while(j&bit){j^=bit;bit/=2;}
        j^=bit;
        if(i<j){Complex saved=values[i];values[i]=values[j];values[j]=saved;}
    }
    for(int width=2,level=0;width<=n;width*=2,level++){
        Complex step={step_re[level],inverse?-step_im[level]:step_im[level]};
        for(int start=0;start<n;start+=width){
            Complex factor={1,0};
            for(int j=0;j<width/2;j++){
                int left=start+j,right=left+width/2;
                Complex x=values[left],y=multiply(values[right],factor);
                values[left].re=x.re+y.re; values[left].im=x.im+y.im;
                values[right].re=x.re-y.re; values[right].im=x.im-y.im;
                factor=multiply(factor,step);
            }
        }
    }
    if(inverse) for(int i=0;i<n;i++){values[i].re/=n;values[i].im/=n;}
}
int main(void){
    int n,m,size=1;
    if(scanf("%d%d",&n,&m)!=2) return 0;
    while(size<n+m-1) size*=2;
    for(int i=0;i<n;i++) scanf("%lf",&a[i].re);
    for(int i=0;i<m;i++) scanf("%lf",&b[i].re);
    fft(a,size,0);fft(b,size,0);
    for(int i=0;i<size;i++) a[i]=multiply(a[i],b[i]);
    fft(a,size,1);
    for(int i=0;i<n+m-1;i++){
        double x=a[i].re;
        printf("%s%d",i?" ":"",(int)(x+(x>=0?0.5:-0.5)));
    }
    puts("");
    return 0;
}`,
      python: `from cmath import exp, pi

def fft(values, inverse=False):
    n = len(values)
    if n == 1:
        return values
    even = fft(values[::2], inverse)
    odd = fft(values[1::2], inverse)
    first, second = [], []
    step = exp(((-2 if inverse else 2) * pi / n) * 1j)
    factor = 1
    for x, y in zip(even, odd):
        term = factor * y
        first.append(x + term)
        second.append(x - term)
        factor *= step
    return first + second

n, m = map(int, input().split())
a = list(map(int, input().split()))
b = list(map(int, input().split()))
count = n + m - 1
size = 1 << (count - 1).bit_length()
a += [0] * (size - n)
b += [0] * (size - m)
result = fft([x * y for x, y in zip(fft(a), fft(b))], inverse=True)
print(*(round(x.real / size) for x in result[:count]))`,
      java: `import java.util.Scanner;
import java.util.StringJoiner;
class Main {
    record Complex(double re,double im){
        Complex add(Complex b){return new Complex(re+b.re,im+b.im);}
        Complex subtract(Complex b){return new Complex(re-b.re,im-b.im);}
        Complex multiply(Complex b){return new Complex(re*b.re-im*b.im,re*b.im+im*b.re);}
    }
    static void fft(Complex[] a,boolean inverse){
        int n=a.length;
        for(int i=1,j=0;i<n;i++){
            int bit=n/2;
            while((j&bit)!=0){j^=bit;bit/=2;}
            j^=bit;
            if(i<j){Complex saved=a[i];a[i]=a[j];a[j]=saved;}
        }
        for(int width=2;width<=n;width*=2){
            double angle=(inverse?-2:2)*Math.PI/width;
            Complex step=new Complex(Math.cos(angle),Math.sin(angle));
            for(int start=0;start<n;start+=width){
                Complex factor=new Complex(1,0);
                for(int j=0;j<width/2;j++){
                    int left=start+j,right=left+width/2;
                    Complex x=a[left],y=a[right].multiply(factor);
                    a[left]=x.add(y);a[right]=x.subtract(y);
                    factor=factor.multiply(step);
                }
            }
        }
    }
    public static void main(String[] args){
        var in=new Scanner(System.in);
        int n=in.nextInt(),m=in.nextInt(),size=1;
        while(size<n+m-1) size*=2;
        Complex[] a=new Complex[size],b=new Complex[size];
        for(int i=0;i<size;i++) a[i]=new Complex(i<n?in.nextInt():0,0);
        for(int i=0;i<size;i++) b[i]=new Complex(i<m?in.nextInt():0,0);
        fft(a,false);fft(b,false);
        for(int i=0;i<size;i++) a[i]=a[i].multiply(b[i]);
        fft(a,true);
        var result=new StringJoiner(" ");
        for(int i=0;i<n+m-1;i++) result.add(Long.toString(Math.round(a[i].re()/size)));
        System.out.println(result);
    }
}`,
    },
  }
]);
