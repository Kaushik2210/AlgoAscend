import { defineTopics } from "./define.ts";

export const distinctStrings = defineTopics([{
  id:"distinct-subsequence-strings",stage:9,minutes:19,
  title:"Count distinct subsequence strings",
  objective:"Count different strings formed by deleting characters, even when many index selections spell the same result.",
  prerequisites:"Subsequences, prefix counting and the multiplication rule.",
  analogy:"Copy your list of words, append the new letter to every copy and merge the lists. If you have seen that letter before, some words already have a place on the original list.",
  explanation:"Keep a running count called all that includes the empty string. Appending the new character to each old string gives a second list of the same size. When a character repeats, subtract the count recorded just before its previous occurrence. Save the old total for this character, then continue. Exclude the empty string exactly once at the end.",
  invariant:"The old strings that also appear in the appended list are exactly the old strings ending in the current letter. Each can be formed using its most recent occurrence as the last position. Removing that position leaves any distinct string from the prefix before that occurrence. This is a one-to-one correspondence, so the stored count is exactly the overlap.",
  pseudocode:"all = 1, previous[letter] = 0\nfor letter in text:\n  before = all\n  all = 2 × before − previous[letter]\n  previous[letter] = before\nreturn all − 1",
  time:"O(n) for n input characters",
  space:"O(1) auxiliary space for 26 saved counts",
  trace:[
    ["Empty prefix · all = 1","Process abca. The empty string is the one starting choice. It lets us form each single-letter string by appending one letter."],
    ["Read ab · all = 4","After a we have the empty string and a. Append b to both to create b and ab. Save 1 for a and 2 for b, the totals immediately before those letters."],
    ["Read abc · all = 8","The letter c is new. Append it to four strings to make c, ac, bc and abc. All eight choices are distinct. The final letter will be a again."],
    ["Read abca · all = 15","Appending a creates eight candidates. Only the single-letter a already existed, so subtract the 1 saved before the first a. Of the 15 distinct strings, 14 are nonempty."],
  ],
  misconception:"Saving the count after processing a letter subtracts too much at its next occurrence. Save the value before doubling.",
  debug:"For aaa the distinct nonempty strings are a, aa and aaa. Counting choices of indices would give seven instead.",
  fill:"Which earlier prefix determines the number of repeated endings?",
  edgeCases:["A single letter gives one nonempty string.","A run of identical letters gives one string per length.","If every letter is different, all nonempty index selections are distinct."],
  revision:"Compare the two ways to count subsequences in aba. Which selections collapse to the same string?",
  further:"Adapt the update to a large alphabet by storing only the letters that have appeared.",
  quiz:{question:"Before the first x the total was 4. Before the next x it is 12. What is the new total including the empty string?",answers:["20","24","16"],correct:0,feedback:"Double 12 and subtract the four old strings ending in x. The new total is 20."},
  practice:{
    title:"Different words after deletions",
    description:"Delete any number of characters without changing the order of those left. Count the different nonempty strings you can produce. Identical strings made from different positions count only once.",
    format:"Read one lowercase string. Print the exact number of different nonempty subsequences.",
    constraints:"The string contains 1 to 60 lowercase English letters. Use signed 64-bit counts in C and Java.",
    input:"abca\n",output:"14\n",
    hints:["Include the empty string during the computation so the next letter can start a new word.","The duplicated endings correspond to all strings available just before this letter last appeared."],
  },
  code:{
    c:String.raw`#include <stdio.h>
int main(void) {
    char text[61];
    long long previous[26] = {0}, all = 1;
    if (scanf("%60s", text) != 1) return 1;
    for (int i = 0; text[i]; ++i) {
        int c = text[i] - 'a';
        long long before = all;
        all = 2 * before - previous[c];
        previous[c] = before;
    }
    printf("%lld\n", all - 1);
    return 0;
}`,
    python:String.raw`text = input().strip()
previous = {}
total = 1
for letter in text:
    before = total
    total = 2 * before - previous.get(letter, 0)
    previous[letter] = before
print(total - 1)`,
    java:String.raw`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String text = new Scanner(System.in).next();
        long[] previous = new long[26];
        long total = 1;
        for (int i = 0; i < text.length(); i++) {
            int c = text.charAt(i) - 'a';
            long before = total;
            total = 2 * before - previous[c];
            previous[c] = before;
        }
        System.out.println(total - 1);
    }
}`,
  },
}]);
