import { TOPICS } from './dsa-data';

type Code = { java: string; python: string };

const SOLUTIONS: Record<string, Code> = {
  'arrays-1': {
    java: `import java.util.*;
public class TwoSum {
  public static void main(String[] args) {
    int[] a={2,7,11,15}; int t=9; Map<Integer,Integer> m=new HashMap<>();
    for(int i=0;i<a.length;i++){int c=t-a[i];if(m.containsKey(c)){System.out.println(Arrays.toString(new int[]{m.get(c),i}));return;}m.put(a[i],i);}
    System.out.println("no pair");
  }
}`,
    python: `def two_sum(a, t):
    seen = {}
    for i, x in enumerate(a):
        if t - x in seen: return [seen[t - x], i]
        seen[x] = i
    return []
print(two_sum([2, 7, 11, 15], 9))`,
  },
  'arrays-2': {
    java: `public class BestTimeToBuyAndSellStock {
  public static void main(String[] args) {
    int[] a={7,1,5,3,6,4}; int low=Integer.MAX_VALUE,best=0;
    for(int x:a){low=Math.min(low,x);best=Math.max(best,x-low);}
    System.out.println(best);
  }
}`,
    python: `def best_profit(a):
    low, best = a[0], 0
    for x in a:
        low = min(low, x)
        best = max(best, x - low)
    return best
print(best_profit([7, 1, 5, 3, 6, 4]))`,
  },
  'arrays-3': {
    java: `public class MaximumSubarray {
  public static void main(String[] args) {
    int[] a={-2,1,-3,4,-1,2,1,-5,4}; int cur=a[0],best=a[0];
    for(int i=1;i<a.length;i++){cur=Math.max(a[i],cur+a[i]);best=Math.max(best,cur);}
    System.out.println(best);
  }
}`,
    python: `def max_subarray(a):
    cur = best = a[0]
    for x in a[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best
print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))`,
  },
  'arrays-4': {
    java: `import java.util.*;
public class ProductOfArrayExceptSelf {
  public static void main(String[] args) {
    int[] a={1,2,3,4},r=new int[a.length]; int p=1;
    for(int i=0;i<a.length;i++){r[i]=p;p*=a[i];}
    p=1;for(int i=a.length-1;i>=0;i--){r[i]*=p;p*=a[i];}
    System.out.println(Arrays.toString(r));
  }
}`,
    python: `def product_except_self(a):
    r, p = [1] * len(a), 1
    for i, x in enumerate(a): r[i], p = p, p * x
    p = 1
    for i in range(len(a) - 1, -1, -1): r[i], p = r[i] * p, p * a[i]
    return r
print(product_except_self([1, 2, 3, 4]))`,
  },
  'arrays-5': {
    java: `import java.util.*;
public class MoveZeroes {
  public static void main(String[] args) {
    int[] a={0,1,0,3,12}; int w=0;
    for(int x:a)if(x!=0)a[w++]=x;
    while(w<a.length)a[w++]=0;
    System.out.println(Arrays.toString(a));
  }
}`,
    python: `def move_zeroes(a):
    kept = [x for x in a if x != 0]
    return kept + [0] * (len(a) - len(kept))
print(move_zeroes([0, 1, 0, 3, 12]))`,
  },
  'arrays-6': {
    java: `import java.util.*;
public class ContainsDuplicate {
  public static void main(String[] args) {
    int[] a={1,2,3,1}; Set<Integer> s=new HashSet<>(); boolean found=false;
    for(int x:a)if(!s.add(x)){found=true;break;}
    System.out.println(found);
  }
}`,
    python: `def contains_duplicate(a):
    seen = set()
    for x in a:
        if x in seen: return True
        seen.add(x)
    return False
print(contains_duplicate([1, 2, 3, 1]))`,
  },
  'arrays-7': {
    java: `public class MajorityElement {
  public static void main(String[] args) {
    int[] a={2,2,1,1,1,2,2}; int count=0,value=0;
    for(int x:a){if(count==0)value=x;count+=x==value?1:-1;}
    System.out.println(value);
  }
}`,
    python: `def majority(a):
    count = value = 0
    for x in a:
        if count == 0: value = x
        count += 1 if x == value else -1
    return value
print(majority([2, 2, 1, 1, 1, 2, 2]))`,
  },
  'arrays-8': {
    java: `public class MissingNumber {
  public static void main(String[] args) {
    int[] a={3,0,1}; int missing=a.length;
    for(int i=0;i<a.length;i++)missing+=i-a[i];
    System.out.println(missing);
  }
}`,
    python: `def missing_number(a):
    missing = len(a)
    for i, x in enumerate(a): missing += i - x
    return missing
print(missing_number([3, 0, 1]))`,
  },
  'arrays-9': {
    java: `import java.util.*;
public class RotateArray {
  public static void main(String[] args) {
    int[] a={1,2,3,4,5,6,7}; int k=3; k%=a.length;
    int[] r=new int[a.length]; for(int i=0;i<a.length;i++)r[(i+k)%a.length]=a[i];
    System.out.println(Arrays.toString(r));
  }
}`,
    python: `def rotate(a, k):
    if not a: return a
    k %= len(a)
    return a[-k:] + a[:-k] if k else a
print(rotate([1, 2, 3, 4, 5, 6, 7], 3))`,
  },
  'arrays-10': {
    java: `import java.util.*;
public class MergeIntervals {
  public static void main(String[] args) {
    int[][] a={{1,3},{2,6},{8,10},{15,18}}; Arrays.sort(a,(x,y)->x[0]-y[0]);
    List<int[]> r=new ArrayList<>();
    for(int[] x:a){if(r.isEmpty()||r.get(r.size()-1)[1]<x[0])r.add(x.clone());else r.get(r.size()-1)[1]=Math.max(r.get(r.size()-1)[1],x[1]);}
    System.out.println(Arrays.deepToString(r.toArray(new int[0][])));
  }
}`,
    python: `def merge_intervals(a):
    out = []
    for x, y in sorted(a):
        if not out or out[-1][1] < x: out.append([x, y])
        else: out[-1][1] = max(out[-1][1], y)
    return out
print(merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]]))`,
  },
  'arrays-11': {
    java: `import java.util.*;
public class ThreeSum {
  public static void main(String[] args) {
    int[] a={-1,0,1,2,-1,-4}; Arrays.sort(a); List<List<Integer>> out=new ArrayList<>();
    for(int i=0;i<a.length-2;i++){if(i>0&&a[i]==a[i-1])continue;int l=i+1,r=a.length-1;
      while(l<r){int s=a[i]+a[l]+a[r];if(s==0){out.add(Arrays.asList(a[i],a[l],a[r]));int x=a[l],y=a[r];while(l<r&&a[l]==x)l++;while(l<r&&a[r]==y)r--;}else if(s<0)l++;else r--;}}
    System.out.println(out);
  }
}`,
    python: `def three_sum(a):
    a.sort(); out = []
    for i in range(len(a) - 2):
        if i and a[i] == a[i - 1]: continue
        l, r = i + 1, len(a) - 1
        while l < r:
            s = a[i] + a[l] + a[r]
            if s == 0:
                out.append([a[i], a[l], a[r]]); l += 1; r -= 1
                while l < r and a[l] == a[l - 1]: l += 1
                while l < r and a[r] == a[r + 1]: r -= 1
            elif s < 0: l += 1
            else: r -= 1
    return out
print(three_sum([-1, 0, 1, 2, -1, -4]))`,
  },
  'arrays-12': {
    java: `public class ContainerWithMostWater {
  public static void main(String[] args) {
    int[] h={1,8,6,2,5,4,8,3,7}; int l=0,r=h.length-1,best=0;
    while(l<r){best=Math.max(best,(r-l)*Math.min(h[l],h[r]));if(h[l]<h[r])l++;else r--;}
    System.out.println(best);
  }
}`,
    python: `def max_area(h):
    l, r, best = 0, len(h) - 1, 0
    while l < r:
        best = max(best, (r - l) * min(h[l], h[r]))
        if h[l] < h[r]: l += 1
        else: r -= 1
    return best
print(max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]))`,
  },
  'arrays-13': {
    java: `import java.util.*;
public class SubarraySumEqualsK {
  public static void main(String[] args) {
    int[] a={1,1,1}; int k=2,sum=0,count=0; Map<Integer,Integer> m=new HashMap<>();m.put(0,1);
    for(int x:a){sum+=x;count+=m.getOrDefault(sum-k,0);m.put(sum,m.getOrDefault(sum,0)+1);}
    System.out.println(count);
  }
}`,
    python: `def subarray_sum(a, k):
    counts, total, result = {0: 1}, 0, 0
    for x in a:
        total += x
        result += counts.get(total - k, 0)
        counts[total] = counts.get(total, 0) + 1
    return result
print(subarray_sum([1, 1, 1], 2))`,
  },
  'arrays-14': {
    java: `import java.util.*;
public class LongestConsecutiveSequence {
  public static void main(String[] args) {
    int[] a={100,4,200,1,3,2}; Set<Integer> s=new HashSet<>();for(int x:a)s.add(x);int best=0;
    for(int x:s)if(!s.contains(x-1)){int y=x;while(s.contains(y))y++;best=Math.max(best,y-x);}
    System.out.println(best);
  }
}`,
    python: `def longest_consecutive(a):
    s, best = set(a), 0
    for x in s:
        if x - 1 not in s:
            y = x
            while y in s: y += 1
            best = max(best, y - x)
    return best
print(longest_consecutive([100, 4, 200, 1, 3, 2]))`,
  },
  'arrays-15': {
    java: `public class LargestElement {
  public static void main(String[] args) {
    int[] a={3,9,2,7}; int best=a[0];
    for(int x:a)if(x>best)best=x;
    System.out.println(best);
  }
}`,
    python: `def largest(a):
    best = a[0]
    for x in a:
        if x > best: best = x
    return best
print(largest([3, 9, 2, 7]))`,
  },
  'strings-1': {
java: `public class ValidPalindrome {
  public static void main(String[] args) {
String s="A man, a plan, a canal: Panama"; int l=0,r=s.length()-1;
while(l<r){while(l<r&&!Character.isLetterOrDigit(s.charAt(l)))l++;while(l<r&&!Character.isLetterOrDigit(s.charAt(r)))r--;
  if(Character.toLowerCase(s.charAt(l++))!=Character.toLowerCase(s.charAt(r--))){System.out.println(false);return;}}
System.out.println(true);
  }
}`,
python: `def palindrome(s):
a = [c.lower() for c in s if c.isalnum()]
return a == a[::-1]
print(palindrome("A man, a plan, a canal: Panama"))`,
  },
  'strings-2': {
java: `public class ValidAnagram {
  public static void main(String[] args) {
String a="anagram",b="nagaram"; int[] c=new int[26];
for(char x:a.toCharArray())c[x-'a']++;
for(char x:b.toCharArray())c[x-'a']--;
for(int x:c)if(x!=0){System.out.println(false);return;}
System.out.println(true);
  }
}`,
python: `def anagram(a, b):
if len(a) != len(b): return False
counts = {}
for c in a: counts[c] = counts.get(c, 0) + 1
for c in b: counts[c] = counts.get(c, 0) - 1
return all(v == 0 for v in counts.values())
print(anagram("anagram", "nagaram"))`,
  },
  'strings-3': {
java: `public class FirstUniqueCharacter {
  public static void main(String[] args) {
String s="leetcode"; int[] c=new int[26];
for(char x:s.toCharArray())c[x-'a']++;
for(int i=0;i<s.length();i++)if(c[s.charAt(i)-'a']==1){System.out.println(i);return;}
System.out.println(-1);
  }
}`,
python: `def first_unique(s):
counts = {}
for c in s: counts[c] = counts.get(c, 0) + 1
for i, c in enumerate(s):
    if counts[c] == 1: return i
return -1
print(first_unique("leetcode"))`,
  },
  'strings-4': {
java: `public class LongestCommonPrefix {
  public static void main(String[] args) {
String[] a={"flower","flow","flight"}; String p=a[0];
for(String s:a){while(!s.startsWith(p))p=p.substring(0,p.length()-1);}
System.out.println(p);
  }
}`,
python: `def common_prefix(words):
p = words[0]
for word in words:
    while not word.startswith(p): p = p[:-1]
return p
print(common_prefix(["flower", "flow", "flight"]))`,
  },
  'strings-5': {
java: `import java.util.*;
public class ReverseWordsInAString {
  public static void main(String[] args) {
String[] words="the sky is blue".trim().split("\\\\s+"); List<String> out=new ArrayList<>();
for(int i=words.length-1;i>=0;i--)out.add(words[i]);
System.out.println(String.join(" ",out));
  }
}`,
python: `def reverse_words(s):
return " ".join(s.split()[::-1])
print(reverse_words("the sky is blue"))`,
  },
  'strings-6': {
java: `public class StringCompression {
  public static void main(String[] args) {
char[] a={'a','a','b','b','c','c','c'}; StringBuilder out=new StringBuilder();
for(int i=0;i<a.length;){int j=i+1;while(j<a.length&&a[j]==a[i])j++;out.append(a[i]);if(j-i>1)out.append(j-i);i=j;}
System.out.println(out.length()+" "+out);
  }
}`,
python: `def compress(s):
out, i = [], 0
while i < len(s):
    j = i + 1
    while j < len(s) and s[j] == s[i]: j += 1
    out.append(s[i])
    if j - i > 1: out.extend(str(j - i))
    i = j
return "".join(out)
print(compress("aabbccc"))`,
  },
  'strings-7': {
java: `public class LongestPalindromicSubstring {
  public static void main(String[] args) {
String s="babad"; int start=0,best=0;
for(int i=0;i<s.length();i++)for(int d=0;d<2;d++){int l=i,r=i+d;
  while(l>=0&&r<s.length()&&s.charAt(l)==s.charAt(r)){if(r-l+1>best){start=l;best=r-l+1;}l--;r++;}}
System.out.println(s.substring(start,start+best));
  }
}`,
python: `def longest_palindrome(s):
best = ""
for i in range(len(s)):
    for l, r in ((i, i), (i, i + 1)):
        while l >= 0 and r < len(s) and s[l] == s[r]:
            if r - l + 1 > len(best): best = s[l:r + 1]
            l -= 1; r += 1
return best
print(longest_palindrome("babad"))`,
  },
  'strings-8': {
java: `import java.util.*;
public class GroupAnagrams {
  public static void main(String[] args) {
String[] a={"eat","tea","tan","ate","nat","bat"}; Map<String,List<String>> m=new LinkedHashMap<>();
for(String s:a){char[] c=s.toCharArray();Arrays.sort(c);m.computeIfAbsent(new String(c),k->new ArrayList<>()).add(s);}
System.out.println(m.values());
  }
}`,
python: `def group_anagrams(words):
groups = {}
for word in words:
    key = "".join(sorted(word))
    groups.setdefault(key, []).append(word)
return list(groups.values())
print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))`,
  },
  'strings-9': {
java: `public class IsomorphicStrings {
  public static void main(String[] args) {
String a="egg",b="add"; int[] x=new int[256],y=new int[256]; boolean ok=true;
for(int i=0;i<a.length();i++){char p=a.charAt(i),q=b.charAt(i);if(x[p]!=y[q]){ok=false;break;}x[p]=y[q]=i+1;}
System.out.println(ok);
  }
}`,
python: `def isomorphic(a, b):
if len(a) != len(b): return False
ab, ba = {}, {}
for x, y in zip(a, b):
    if ab.get(x, y) != y or ba.get(y, x) != x: return False
    ab[x], ba[y] = y, x
return True
print(isomorphic("egg", "add"))`,
  },
  'strings-10': {
java: `import java.util.*;
public class RomanToInteger {
  public static void main(String[] args) {
String s="MCMXCIV"; Map<Character,Integer> m=new HashMap<>();
m.put('I',1);m.put('V',5);m.put('X',10);m.put('L',50);m.put('C',100);m.put('D',500);m.put('M',1000);int sum=0;
for(int i=0;i<s.length();i++){int v=m.get(s.charAt(i));if(i+1<s.length()&&v<m.get(s.charAt(i+1)))sum-=v;else sum+=v;}
System.out.println(sum);
  }
}`,
python: `def roman_to_int(s):
values = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
total = 0
for i, c in enumerate(s):
    if i + 1 < len(s) and values[c] < values[s[i + 1]]: total -= values[c]
    else: total += values[c]
return total
print(roman_to_int("MCMXCIV"))`,
  },
  'strings-11': {
java: `public class ImplementStrStr {
  public static void main(String[] args) {
String s="sadbutsad",p="sad"; int result=-1;
for(int i=0;i+p.length()<=s.length();i++)if(s.substring(i,i+p.length()).equals(p)){result=i;break;}
System.out.println(result);
  }
}`,
python: `def find_substring(s, p):
for i in range(len(s) - len(p) + 1):
    if s[i:i + len(p)] == p: return i
return -1
print(find_substring("sadbutsad", "sad"))`,
  },
  'strings-12': {
java: `public class LongestRepeatingCharacterReplacement {
  public static void main(String[] args) {
String s="AABABBA"; int k=1; int[] c=new int[26]; int l=0,best=0,max=0;
for(int r=0;r<s.length();r++){max=Math.max(max,++c[s.charAt(r)-'A']);while(r-l+1-max>k)c[s.charAt(l++)-'A']--;best=Math.max(best,r-l+1);}
System.out.println(best);
  }
}`,
python: `def character_replacement(s, k):
counts, left, best, most = [0] * 26, 0, 0, 0
for right, c in enumerate(s):
    counts[ord(c) - 65] += 1
    most = max(most, counts[ord(c) - 65])
    while right - left + 1 - most > k:
        counts[ord(s[left]) - 65] -= 1; left += 1
    best = max(best, right - left + 1)
return best
print(character_replacement("AABABBA", 1))`,
  },
  'strings-13': {
java: `public class MinimumWindowSubstring {
  public static void main(String[] args) {
String s="ADOBECODEBANC",t="ABC"; int[] need=new int[128];for(char c:t.toCharArray())need[c]++;
int l=0,miss=t.length(),start=0,best=s.length()+1;
for(int r=0;r<s.length();r++){if(need[s.charAt(r)]-->0)miss--;while(miss==0){if(r-l+1<best){best=r-l+1;start=l;}if(++need[s.charAt(l++)]>0)miss++;}}
System.out.println(best>s.length()?"":s.substring(start,start+best));
  }
}`,
python: `def min_window(s, t):
need = {}
for c in t: need[c] = need.get(c, 0) + 1
left, missing, best = 0, len(t), (len(s) + 1, 0)
for right, c in enumerate(s):
    if need.get(c, 0) > 0: missing -= 1
    need[c] = need.get(c, 0) - 1
    while missing == 0:
        if right - left + 1 < best[0]: best = (right - left + 1, left)
        need[s[left]] += 1
        if need[s[left]] > 0: missing += 1
        left += 1
return "" if best[0] > len(s) else s[best[1]:best[1] + best[0]]
print(min_window("ADOBECODEBANC", "ABC"))`,
  },
  'strings-14': {
java: `import java.util.*;
public class DecodeString {
  public static void main(String[] args) {
String s="3[a2[c]]"; Stack<Integer> nums=new Stack<>();Stack<StringBuilder> parts=new Stack<>();
StringBuilder cur=new StringBuilder();int n=0;
for(char c:s.toCharArray()){if(Character.isDigit(c))n=n*10+c-'0';else if(c=='['){nums.push(n);parts.push(cur);n=0;cur=new StringBuilder();}
  else if(c==']'){StringBuilder p=parts.pop();for(int i=nums.pop();i>0;i--)p.append(cur);cur=p;}else cur.append(c);}
System.out.println(cur);
  }
}`,
python: `def decode(s):
nums, parts, cur, n = [], [], "", 0
for c in s:
    if c.isdigit(): n = n * 10 + int(c)
    elif c == "[": nums.append(n); parts.append(cur); cur = ""; n = 0
    elif c == "]": cur = parts.pop() + cur * nums.pop()
    else: cur += c
return cur
print(decode("3[a2[c]]"))`,
  },
  'strings-15': {
java: `public class AddStrings {
  public static void main(String[] args) {
String a="456",b="77";int i=a.length()-1,j=b.length()-1,carry=0;StringBuilder out=new StringBuilder();
while(i>=0||j>=0||carry>0){int sum=carry+(i>=0?a.charAt(i--)-'0':0)+(j>=0?b.charAt(j--)-'0':0);out.append(sum%10);carry=sum/10;}
System.out.println(out.reverse());
  }
}`,
python: `def add_strings(a, b):
i, j, carry, out = len(a) - 1, len(b) - 1, 0, []
while i >= 0 or j >= 0 or carry:
    total = carry + (int(a[i]) if i >= 0 else 0) + (int(b[j]) if j >= 0 else 0)
    out.append(str(total % 10)); carry = total // 10; i -= 1; j -= 1
return "".join(reversed(out))
print(add_strings("456", "77"))`,
  },
  'hashing-1': {
java: `import java.util.*;
public class TwoSumHashing {
  public static void main(String[] args) {
int[] a={2,7,11,15};int target=9;Map<Integer,Integer> seen=new HashMap<>();
for(int i=0;i<a.length;i++){int c=target-a[i];if(seen.containsKey(c)){System.out.println(Arrays.toString(new int[]{seen.get(c),i}));return;}seen.put(a[i],i);}
System.out.println("no pair");
  }
}`,
python: `def two_sum(a, target):
seen = {}
for i, x in enumerate(a):
    if target - x in seen: return [seen[target - x], i]
    seen[x] = i
return []
print(two_sum([2, 7, 11, 15], 9))`,
  },
  'hashing-2': {
java: `import java.util.*;
public class ContainsDuplicateHashing {
  public static void main(String[] args) {
int[] a={1,2,3,1};Set<Integer> seen=new HashSet<>();boolean duplicate=false;
for(int x:a)if(!seen.add(x)){duplicate=true;break;}
System.out.println(duplicate);
  }
}`,
python: `def contains_duplicate(a):
seen = set()
for x in a:
    if x in seen: return True
    seen.add(x)
return False
print(contains_duplicate([1, 2, 3, 1]))`,
  },
  'hashing-3': {
java: `public class ValidAnagramHashing {
  public static void main(String[] args) {
String a="listen",b="silent";int[] count=new int[26];
for(char c:a.toCharArray())count[c-'a']++;
for(char c:b.toCharArray())count[c-'a']--;
boolean ok=true;for(int x:count)if(x!=0)ok=false;
System.out.println(ok);
  }
}`,
python: `def is_anagram(a, b):
if len(a) != len(b): return False
count = {}
for c in a: count[c] = count.get(c, 0) + 1
for c in b: count[c] = count.get(c, 0) - 1
return all(v == 0 for v in count.values())
print(is_anagram("listen", "silent"))`,
  },
  'hashing-4': {
java: `import java.util.*;
public class GroupAnagramsHashing {
  public static void main(String[] args) {
String[] words={"eat","tea","tan","ate","nat","bat"};Map<String,List<String>> groups=new LinkedHashMap<>();
for(String w:words){char[] c=w.toCharArray();Arrays.sort(c);groups.computeIfAbsent(new String(c),x->new ArrayList<>()).add(w);}
System.out.println(groups.values());
  }
}`,
python: `def group_anagrams(words):
groups = {}
for word in words:
    key = "".join(sorted(word))
    groups.setdefault(key, []).append(word)
return list(groups.values())
print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))`,
  },
  'hashing-5': {
java: `import java.util.*;
public class TopKFrequentElements {
  public static void main(String[] args) {
int[] a={1,1,1,2,2,3};Map<Integer,Integer> count=new HashMap<>();for(int x:a)count.put(x,count.getOrDefault(x,0)+1);
List<Integer> keys=new ArrayList<>(count.keySet());keys.sort((x,y)->count.get(y)-count.get(x));
System.out.println(keys.subList(0,2));
  }
}`,
python: `def top_k(a, k):
counts = {}
for x in a: counts[x] = counts.get(x, 0) + 1
return sorted(counts, key=counts.get, reverse=True)[:k]
print(top_k([1, 1, 1, 2, 2, 3], 2))`,
  },
  'hashing-6': {
java: `import java.util.*;
public class LongestConsecutiveHashing {
  public static void main(String[] args) {
int[] a={100,4,200,1,3,2};Set<Integer>s=new HashSet<>();for(int x:a)s.add(x);int best=0;
for(int x:s)if(!s.contains(x-1)){int y=x;while(s.contains(y))y++;best=Math.max(best,y-x);}
System.out.println(best);
  }
}`,
python: `def longest_consecutive(a):
values, best = set(a), 0
for x in values:
    if x - 1 not in values:
        y = x
        while y in values: y += 1
        best = max(best, y - x)
return best
print(longest_consecutive([100, 4, 200, 1, 3, 2]))`,
  },
  'hashing-7': {
java: `import java.util.*;
public class SubarraySumEqualsKHashing {
  public static void main(String[] args) {
int[] a={1,2,3};int k=3,sum=0,total=0;Map<Integer,Integer> counts=new HashMap<>();counts.put(0,1);
for(int x:a){sum+=x;total+=counts.getOrDefault(sum-k,0);counts.put(sum,counts.getOrDefault(sum,0)+1);}
System.out.println(total);
  }
}`,
python: `def subarray_sum(a, k):
counts, total, result = {0: 1}, 0, 0
for x in a:
    total += x
    result += counts.get(total - k, 0)
    counts[total] = counts.get(total, 0) + 1
return result
print(subarray_sum([1, 2, 3], 3))`,
  },
  'hashing-8': {
java: `import java.util.*;
public class IntersectionOfTwoArrays {
  public static void main(String[] args) {
int[] a={1,2,2,1},b={2,2};Set<Integer>s=new HashSet<>();for(int x:a)s.add(x);
Set<Integer> out=new TreeSet<>();for(int x:b)if(s.contains(x))out.add(x);
System.out.println(out);
  }
}`,
python: `def intersection(a, b):
return sorted(set(a) & set(b))
print(intersection([1, 2, 2, 1], [2, 2]))`,
  },
  'hashing-9': {
java: `public class IsomorphicStringsHashing {
  public static void main(String[] args) {
String a="paper",b="title";int[] x=new int[256],y=new int[256];boolean ok=true;
for(int i=0;i<a.length();i++){char p=a.charAt(i),q=b.charAt(i);if(x[p]!=y[q]){ok=false;break;}x[p]=y[q]=i+1;}
System.out.println(ok);
  }
}`,
python: `def isomorphic(a, b):
if len(a) != len(b): return False
ab, ba = {}, {}
for x, y in zip(a, b):
    if ab.get(x, y) != y or ba.get(y, x) != x: return False
    ab[x], ba[y] = y, x
return True
print(isomorphic("paper", "title"))`,
  },
  'hashing-10': {
java: `import java.util.*;
public class WordPattern {
  public static void main(String[] args) {
String p="abba";String[] words="dog cat cat dog".split(" ");Map<Character,String> a=new HashMap<>();Map<String,Character>b=new HashMap<>();boolean ok=p.length()==words.length;
for(int i=0;ok&&i<p.length();i++){char c=p.charAt(i);String w=words[i];if(a.containsKey(c)&&!a.get(c).equals(w)||b.containsKey(w)&&b.get(w)!=c)ok=false;else{a.put(c,w);b.put(w,c);}}
System.out.println(ok);
  }
}`,
python: `def word_pattern(pattern, text):
words = text.split()
if len(pattern) != len(words): return False
a, b = {}, {}
for c, w in zip(pattern, words):
    if a.get(c, w) != w or b.get(w, c) != c: return False
    a[c], b[w] = w, c
return True
print(word_pattern("abba", "dog cat cat dog"))`,
  },
  'hashing-11': {
java: `import java.util.*;
public class HappyNumber {
  public static void main(String[] args) {
int n=19;Set<Integer> seen=new HashSet<>();
while(n!=1&&seen.add(n)){int sum=0;while(n>0){int d=n%10;sum+=d*d;n/=10;}n=sum;}
System.out.println(n==1);
  }
}`,
python: `def happy(n):
seen = set()
while n != 1 and n not in seen:
    seen.add(n)
    n = sum(int(c) ** 2 for c in str(n))
return n == 1
print(happy(19))`,
  },
  'hashing-12': {
java: `import java.util.*;
public class FindAllAnagramsInAString {
  public static void main(String[] args) {
String s="cbaebabacd",p="abc";int[] need=new int[26],win=new int[26];for(char c:p.toCharArray())need[c-'a']++;List<Integer> out=new ArrayList<>();
for(int i=0;i<s.length();i++){win[s.charAt(i)-'a']++;if(i>=p.length())win[s.charAt(i-p.length())-'a']--;if(i+1>=p.length()&&Arrays.equals(need,win))out.add(i-p.length()+1);}
System.out.println(out);
  }
}`,
python: `def find_anagrams(s, p):
need = {}
for c in p: need[c] = need.get(c, 0) + 1
out = []
for i in range(len(s) - len(p) + 1):
    counts = {}
    for c in s[i:i + len(p)]: counts[c] = counts.get(c, 0) + 1
    if counts == need: out.append(i)
return out
print(find_anagrams("cbaebabacd", "abc"))`,
  },
  'hashing-13': {
java: `public class FirstUniqueCharacterHashing {
  public static void main(String[] args) {
String s="loveleetcode";int[] count=new int[26];for(char c:s.toCharArray())count[c-'a']++;
int answer=-1;for(int i=0;i<s.length();i++)if(count[s.charAt(i)-'a']==1){answer=i;break;}
System.out.println(answer);
  }
}`,
python: `def first_unique(s):
count = {}
for c in s: count[c] = count.get(c, 0) + 1
for i, c in enumerate(s):
    if count[c] == 1: return i
return -1
print(first_unique("loveleetcode"))`,
  },
  'hashing-14': {
java: `import java.util.*;
public class NearbyDuplicate {
  public static void main(String[] args) {
int[] a={1,2,3,1};int k=3;Map<Integer,Integer> last=new HashMap<>();boolean found=false;
for(int i=0;i<a.length;i++){if(last.containsKey(a[i])&&i-last.get(a[i])<=k){found=true;break;}last.put(a[i],i);}
System.out.println(found);
  }
}`,
python: `def nearby_duplicate(a, k):
last = {}
for i, x in enumerate(a):
    if x in last and i - last[x] <= k: return True
    last[x] = i
return False
print(nearby_duplicate([1, 2, 3, 1], 3))`,
  },
  'hashing-15': {
java: `public class RansomNote {
  public static void main(String[] args) {
String note="aa",magazine="aab";int[] count=new int[26];for(char c:magazine.toCharArray())count[c-'a']++;
boolean ok=true;for(char c:note.toCharArray())if(--count[c-'a']<0){ok=false;break;}
System.out.println(ok);
  }
}`,
python: `def can_build(note, magazine):
counts = {}
for c in magazine: counts[c] = counts.get(c, 0) + 1
for c in note:
    if counts.get(c, 0) == 0: return False
    counts[c] -= 1
return True
print(can_build("aa", "aab"))`,
  },
  'two-pointers-1': {
java: `public class ValidPalindromeTwoPointers {
  public static void main(String[] args) {
String s="A man, a plan, a canal: Panama";int l=0,r=s.length()-1;boolean ok=true;
while(l<r){while(l<r&&!Character.isLetterOrDigit(s.charAt(l)))l++;while(l<r&&!Character.isLetterOrDigit(s.charAt(r)))r--;
  if(Character.toLowerCase(s.charAt(l++))!=Character.toLowerCase(s.charAt(r--))){ok=false;break;}}
System.out.println(ok);
  }
}`,
python: `def palindrome(s):
chars = [c.lower() for c in s if c.isalnum()]
left, right = 0, len(chars) - 1
while left < right:
    if chars[left] != chars[right]: return False
    left += 1; right -= 1
return True
print(palindrome("A man, a plan, a canal: Panama"))`,
  },
  'two-pointers-2': {
java: `import java.util.*;
public class TwoSumII {
  public static void main(String[] args) {
int[] a={2,7,11,15};int target=9,l=0,r=a.length-1;
while(l<r){int sum=a[l]+a[r];if(sum==target){System.out.println(Arrays.toString(new int[]{l+1,r+1}));return;}if(sum<target)l++;else r--;}
System.out.println("no pair");
  }
}`,
python: `def two_sum_sorted(a, target):
left, right = 0, len(a) - 1
while left < right:
    total = a[left] + a[right]
    if total == target: return [left + 1, right + 1]
    if total < target: left += 1
    else: right -= 1
return []
print(two_sum_sorted([2, 7, 11, 15], 9))`,
  },
  'two-pointers-3': {
java: `import java.util.*;
public class ThreeSumTwoPointers {
  public static void main(String[] args) {
int[] a={-1,0,1,2,-1,-4};Arrays.sort(a);List<List<Integer>> out=new ArrayList<>();
for(int i=0;i<a.length-2;i++){if(i>0&&a[i]==a[i-1])continue;int l=i+1,r=a.length-1;
  while(l<r){int sum=a[i]+a[l]+a[r];if(sum==0){out.add(Arrays.asList(a[i],a[l],a[r]));int x=a[l++],y=a[r--];while(l<r&&a[l]==x)l++;while(l<r&&a[r]==y)r--;}else if(sum<0)l++;else r--;}}
System.out.println(out);
  }
}`,
python: `def three_sum(a):
a.sort(); out = []
for i in range(len(a) - 2):
    if i and a[i] == a[i - 1]: continue
    l, r = i + 1, len(a) - 1
    while l < r:
        total = a[i] + a[l] + a[r]
        if total == 0:
            out.append([a[i], a[l], a[r]]); l += 1; r -= 1
            while l < r and a[l] == a[l - 1]: l += 1
            while l < r and a[r] == a[r + 1]: r -= 1
        elif total < 0: l += 1
        else: r -= 1
return out
print(three_sum([-1, 0, 1, 2, -1, -4]))`,
  },
  'two-pointers-4': {
java: `public class ContainerWithMostWaterTwoPointers {
  public static void main(String[] args) {
int[] h={1,8,6,2,5,4,8,3,7};int l=0,r=h.length-1,best=0;
while(l<r){best=Math.max(best,(r-l)*Math.min(h[l],h[r]));if(h[l]<h[r])l++;else r--;}
System.out.println(best);
  }
}`,
python: `def max_area(h):
left, right, best = 0, len(h) - 1, 0
while left < right:
    best = max(best, (right - left) * min(h[left], h[right]))
    if h[left] < h[right]: left += 1
    else: right -= 1
return best
print(max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]))`,
  },
  'two-pointers-5': {
java: `import java.util.*;
public class RemoveDuplicatesFromSortedArray {
  public static void main(String[] args) {
int[] a={1,1,2};int n=0;
for(int x:a)if(n==0||x!=a[n-1])a[n++]=x;
System.out.println(n+" "+Arrays.toString(Arrays.copyOf(a,n)));
  }
}`,
python: `def remove_duplicates(a):
out = []
for x in a:
    if not out or x != out[-1]: out.append(x)
return out
print(remove_duplicates([1, 1, 2]))`,
  },
  'two-pointers-6': {
java: `import java.util.*;
public class MoveZeroesTwoPointers {
  public static void main(String[] args) {
int[] a={0,1,0,3,12};int write=0;
for(int x:a)if(x!=0)a[write++]=x;
while(write<a.length)a[write++]=0;
System.out.println(Arrays.toString(a));
  }
}`,
python: `def move_zeroes(a):
out = [x for x in a if x != 0]
return out + [0] * (len(a) - len(out))
print(move_zeroes([0, 1, 0, 3, 12]))`,
  },
  'two-pointers-7': {
java: `import java.util.*;
public class SortColors {
  public static void main(String[] args) {
int[] a={2,0,2,1,1,0};int low=0,i=0,high=a.length-1;
while(i<=high){if(a[i]==0){int x=a[low];a[low++]=a[i];a[i++]=x;}else if(a[i]==2){int x=a[high];a[high--]=a[i];a[i]=x;}else i++;}
System.out.println(Arrays.toString(a));
  }
}`,
python: `def sort_colors(a):
low, i, high = 0, 0, len(a) - 1
while i <= high:
    if a[i] == 0: a[low], a[i] = a[i], a[low]; low += 1; i += 1
    elif a[i] == 2: a[i], a[high] = a[high], a[i]; high -= 1
    else: i += 1
return a
print(sort_colors([2, 0, 2, 1, 1, 0]))`,
  },
  'two-pointers-8': {
java: `import java.util.*;
public class SquaresOfASortedArray {
  public static void main(String[] args) {
int[] a={-4,-1,0,3,10},out=new int[a.length];int l=0,r=a.length-1;
for(int i=out.length-1;i>=0;i--)if(Math.abs(a[l])>Math.abs(a[r]))out[i]=a[l]*a[l++];else out[i]=a[r]*a[r--];
System.out.println(Arrays.toString(out));
  }
}`,
python: `def sorted_squares(a):
out = [0] * len(a)
left, right = 0, len(a) - 1
for i in range(len(a) - 1, -1, -1):
    if abs(a[left]) > abs(a[right]): out[i] = a[left] ** 2; left += 1
    else: out[i] = a[right] ** 2; right -= 1
return out
print(sorted_squares([-4, -1, 0, 3, 10]))`,
  },
  'two-pointers-9': {
java: `import java.util.*;
public class RemoveElement {
  public static void main(String[] args) {
int[] a={3,2,2,3};int value=3,n=0;
for(int x:a)if(x!=value)a[n++]=x;
System.out.println(n+" "+Arrays.toString(Arrays.copyOf(a,n)));
  }
}`,
python: `def remove_value(a, value):
kept = [x for x in a if x != value]
return len(kept), kept
print(remove_value([3, 2, 2, 3], 3))`,
  },
  'two-pointers-10': {
java: `public class BackspaceStringCompare {
  public static void main(String[] args) {
String a="ab#c",b="ad#c";int i=a.length()-1,j=b.length()-1;boolean same=true;
while(i>=0||j>=0){int skip=0;while(i>=0&&(skip>0||a.charAt(i)=='#')){if(a.charAt(i--)=='#')skip++;else skip--;}
  skip=0;while(j>=0&&(skip>0||b.charAt(j)=='#')){if(b.charAt(j--)=='#')skip++;else skip--;}
  if(i<0||j<0){same=i==j;break;}if(a.charAt(i--)!=b.charAt(j--)){same=false;break;}}
System.out.println(same);
  }
}`,
python: `def backspace_equal(a, b):
def render(s):
    out = []
    for c in s:
        if c == "#":
            if out: out.pop()
        else: out.append(c)
    return out
return render(a) == render(b)
print(backspace_equal("ab#c", "ad#c"))`,
  },
  'two-pointers-11': {
java: `public class TrappingRainWater {
  public static void main(String[] args) {
int[] h={0,1,0,2,1,0,1,3,2,1,2,1};int l=0,r=h.length-1,lm=0,rm=0,total=0;
while(l<r){if(h[l]<h[r]){lm=Math.max(lm,h[l]);total+=lm-h[l++];}else{rm=Math.max(rm,h[r]);total+=rm-h[r--];}}
System.out.println(total);
  }
}`,
python: `def trapped_water(h):
left, right, lm, rm, total = 0, len(h) - 1, 0, 0, 0
while left < right:
    if h[left] < h[right]: lm = max(lm, h[left]); total += lm - h[left]; left += 1
    else: rm = max(rm, h[right]); total += rm - h[right]; right -= 1
return total
print(trapped_water([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]))`,
  },
  'two-pointers-12': {
java: `public class MinimumSizeSubarraySum {
  public static void main(String[] args) {
int[] a={2,3,1,2,4,3};int target=7,left=0,sum=0,best=a.length+1;
for(int right=0;right<a.length;right++){sum+=a[right];while(sum>=target){best=Math.min(best,right-left+1);sum-=a[left++];}}
System.out.println(best>a.length?0:best);
  }
}`,
python: `def min_subarray(target, a):
left, total, best = 0, 0, len(a) + 1
for right, x in enumerate(a):
    total += x
    while total >= target:
        best = min(best, right - left + 1)
        total -= a[left]; left += 1
return 0 if best > len(a) else best
print(min_subarray(7, [2, 3, 1, 2, 4, 3]))`,
  },
  'two-pointers-13': {
java: `import java.util.*;
public class PartitionLabels {
  public static void main(String[] args) {
String s="ababcbacadefegdehijhklij";int[] last=new int[26];for(int i=0;i<s.length();i++)last[s.charAt(i)-'a']=i;
List<Integer> out=new ArrayList<>();int start=0,end=0;
for(int i=0;i<s.length();i++){end=Math.max(end,last[s.charAt(i)-'a']);if(i==end){out.add(end-start+1);start=i+1;}}
System.out.println(out);
  }
}`,
python: `def partition_labels(s):
last = {c: i for i, c in enumerate(s)}
out, start, end = [], 0, 0
for i, c in enumerate(s):
    end = max(end, last[c])
    if i == end: out.append(end - start + 1); start = i + 1
return out
print(partition_labels("ababcbacadefegdehijhklij"))`,
  },
  'two-pointers-14': {
java: `public class IsSubsequence {
  public static void main(String[] args) {
String a="abc",b="ahbgdc";int i=0;
for(char c:b.toCharArray())if(i<a.length()&&a.charAt(i)==c)i++;
System.out.println(i==a.length());
  }
}`,
python: `def is_subsequence(a, b):
i = 0
for c in b:
    if i < len(a) and a[i] == c: i += 1
return i == len(a)
print(is_subsequence("abc", "ahbgdc"))`,
  },
  'two-pointers-15': {
java: `import java.util.*;
public class MergeSortedArray {
  public static void main(String[] args) {
int[] a={1,2,3,0,0,0},b={2,5,6};int m=3,n=3,i=m-1,j=n-1,k=m+n-1;
while(j>=0){if(i>=0&&a[i]>b[j])a[k--]=a[i--];else a[k--]=b[j--];}
System.out.println(Arrays.toString(a));
  }
}`,
python: `def merge_sorted(a, m, b, n):
i, j, k = m - 1, n - 1, m + n - 1
while j >= 0:
    if i >= 0 and a[i] > b[j]: a[k] = a[i]; i -= 1
    else: a[k] = b[j]; j -= 1
    k -= 1
return a
print(merge_sorted([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3))`,
  },
  'sliding-window-1': {
java: `import java.util.*;
public class LongestSubstringWithoutRepeatingCharacters {
  public static void main(String[] args) {
String s="abcabcbb";Map<Character,Integer> last=new HashMap<>();int left=0,best=0;
for(int right=0;right<s.length();right++){char c=s.charAt(right);if(last.containsKey(c))left=Math.max(left,last.get(c)+1);last.put(c,right);best=Math.max(best,right-left+1);}
System.out.println(best);
  }
}`,
python: `def longest_unique(s):
last, left, best = {}, 0, 0
for right, c in enumerate(s):
    if c in last: left = max(left, last[c] + 1)
    last[c] = right
    best = max(best, right - left + 1)
return best
print(longest_unique("abcabcbb"))`,
  },
  'sliding-window-2': {
java: `public class MinimumWindowSubstringSliding {
  public static void main(String[] args) {
String s="ADOBECODEBANC",t="ABC";int[] need=new int[128];for(char c:t.toCharArray())need[c]++;
int l=0,missing=t.length(),start=0,best=s.length()+1;
for(int r=0;r<s.length();r++){if(need[s.charAt(r)]-->0)missing--;while(missing==0){if(r-l+1<best){best=r-l+1;start=l;}if(++need[s.charAt(l++)]>0)missing++;}}
System.out.println(best>s.length()?"":s.substring(start,start+best));
  }
}`,
python: `def min_window(s, t):
need = {}
for c in t: need[c] = need.get(c, 0) + 1
left, missing, best = 0, len(t), (len(s) + 1, 0)
for right, c in enumerate(s):
    if need.get(c, 0) > 0: missing -= 1
    need[c] = need.get(c, 0) - 1
    while missing == 0:
        if right - left + 1 < best[0]: best = (right - left + 1, left)
        need[s[left]] += 1
        if need[s[left]] > 0: missing += 1
        left += 1
return "" if best[0] > len(s) else s[best[1]:best[1] + best[0]]
print(min_window("ADOBECODEBANC", "ABC"))`,
  },
  'sliding-window-3': {
java: `public class LongestRepeatingCharacterReplacementSliding {
  public static void main(String[] args) {
String s="AABABBA";int k=1;int[] count=new int[26];int left=0,best=0,max=0;
for(int right=0;right<s.length();right++){max=Math.max(max,++count[s.charAt(right)-'A']);while(right-left+1-max>k)count[s.charAt(left++)-'A']--;best=Math.max(best,right-left+1);}
System.out.println(best);
  }
}`,
python: `def character_replacement(s, k):
count, left, best, most = [0] * 26, 0, 0, 0
for right, c in enumerate(s):
    count[ord(c) - 65] += 1
    most = max(most, count[ord(c) - 65])
    while right - left + 1 - most > k:
        count[ord(s[left]) - 65] -= 1; left += 1
    best = max(best, right - left + 1)
return best
print(character_replacement("AABABBA", 1))`,
  },
  'sliding-window-4': {
java: `public class PermutationInString {
  public static void main(String[] args) {
String p="ab",s="eidbaooo";int[] need=new int[26],win=new int[26];for(char c:p.toCharArray())need[c-'a']++;boolean found=false;
for(int i=0;i<s.length();i++){win[s.charAt(i)-'a']++;if(i>=p.length())win[s.charAt(i-p.length())-'a']--;if(i+1>=p.length()&&java.util.Arrays.equals(need,win)){found=true;break;}}
System.out.println(found);
  }
}`,
python: `def contains_permutation(p, s):
if len(p) > len(s): return False
need = {}
for c in p: need[c] = need.get(c, 0) + 1
for i in range(len(s) - len(p) + 1):
    count = {}
    for c in s[i:i + len(p)]: count[c] = count.get(c, 0) + 1
    if count == need: return True
return False
print(contains_permutation("ab", "eidbaooo"))`,
  },
  'sliding-window-5': {
java: `import java.util.*;
public class FindAllAnagramsInAStringSliding {
  public static void main(String[] args) {
String s="cbaebabacd",p="abc";int[] need=new int[26],win=new int[26];for(char c:p.toCharArray())need[c-'a']++;List<Integer> out=new ArrayList<>();
for(int i=0;i<s.length();i++){win[s.charAt(i)-'a']++;if(i>=p.length())win[s.charAt(i-p.length())-'a']--;if(i+1>=p.length()&&Arrays.equals(need,win))out.add(i-p.length()+1);}
System.out.println(out);
  }
}`,
python: `def find_anagrams(s, p):
need = {}
for c in p: need[c] = need.get(c, 0) + 1
out = []
for i in range(len(s) - len(p) + 1):
    count = {}
    for c in s[i:i + len(p)]: count[c] = count.get(c, 0) + 1
    if count == need: out.append(i)
return out
print(find_anagrams("cbaebabacd", "abc"))`,
  },
  'sliding-window-6': {
java: `public class MaximumAverageSubarrayI {
  public static void main(String[] args) {
int[] a={1,12,-5,-6,50,3};int k=4;int sum=0;
for(int i=0;i<k;i++)sum+=a[i];int best=sum;
for(int i=k;i<a.length;i++){sum+=a[i]-a[i-k];best=Math.max(best,sum);}
System.out.println((double)best/k);
  }
}`,
python: `def max_average(a, k):
total = sum(a[:k]); best = total
for i in range(k, len(a)):
    total += a[i] - a[i - k]
    best = max(best, total)
return best / k
print(max_average([1, 12, -5, -6, 50, 3], 4))`,
  },
  'sliding-window-7': {
java: `public class MaxConsecutiveOnesIII {
  public static void main(String[] args) {
int[] a={1,1,1,0,0,0,1,1,1,1,0};int k=2,left=0,zeros=0,best=0;
for(int right=0;right<a.length;right++){if(a[right]==0)zeros++;while(zeros>k)if(a[left++]==0)zeros--;best=Math.max(best,right-left+1);}
System.out.println(best);
  }
}`,
python: `def longest_ones(a, k):
left, zeros, best = 0, 0, 0
for right, x in enumerate(a):
    if x == 0: zeros += 1
    while zeros > k:
        if a[left] == 0: zeros -= 1
        left += 1
    best = max(best, right - left + 1)
return best
print(longest_ones([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2))`,
  },
  'sliding-window-8': {
java: `public class MinimumSizeSubarraySumSliding {
  public static void main(String[] args) {
int[] a={2,3,1,2,4,3};int target=7,left=0,sum=0,best=a.length+1;
for(int right=0;right<a.length;right++){sum+=a[right];while(sum>=target){best=Math.min(best,right-left+1);sum-=a[left++];}}
System.out.println(best>a.length?0:best);
  }
}`,
python: `def min_subarray(target, a):
left, total, best = 0, 0, len(a) + 1
for right, x in enumerate(a):
    total += x
    while total >= target:
        best = min(best, right - left + 1)
        total -= a[left]; left += 1
return 0 if best > len(a) else best
print(min_subarray(7, [2, 3, 1, 2, 4, 3]))`,
  },
  'sliding-window-9': {
java: `import java.util.*;
public class FruitIntoBaskets {
  public static void main(String[] args) {
int[] a={1,2,1,2,3};Map<Integer,Integer> count=new HashMap<>();int left=0,best=0;
for(int right=0;right<a.length;right++){count.put(a[right],count.getOrDefault(a[right],0)+1);while(count.size()>2){int x=a[left++];count.put(x,count.get(x)-1);if(count.get(x)==0)count.remove(x);}best=Math.max(best,right-left+1);}
System.out.println(best);
  }
}`,
python: `def fruit_baskets(a):
count, left, best = {}, 0, 0
for right, x in enumerate(a):
    count[x] = count.get(x, 0) + 1
    while len(count) > 2:
        y = a[left]; count[y] -= 1; left += 1
        if count[y] == 0: del count[y]
    best = max(best, right - left + 1)
return best
print(fruit_baskets([1, 2, 1, 2, 3]))`,
  },
  'sliding-window-10': {
java: `import java.util.*;
public class SlidingWindowMaximum {
  public static void main(String[] args) {
int[] a={1,3,-1,-3,5,3,6,7};int k=3;Deque<Integer> q=new ArrayDeque<>();List<Integer> out=new ArrayList<>();
for(int i=0;i<a.length;i++){while(!q.isEmpty()&&q.peekFirst()<=i-k)q.removeFirst();while(!q.isEmpty()&&a[q.peekLast()]<=a[i])q.removeLast();q.addLast(i);if(i>=k-1)out.add(a[q.peekFirst()]);}
System.out.println(out);
  }
}`,
python: `from collections import deque
def window_max(a, k):
q, out = deque(), []
for i, x in enumerate(a):
    while q and q[0] <= i - k: q.popleft()
    while q and a[q[-1]] <= x: q.pop()
    q.append(i)
    if i >= k - 1: out.append(a[q[0]])
return out
print(window_max([1, 3, -1, -3, 5, 3, 6, 7], 3))`,
  },
  'sliding-window-11': {
java: `import java.util.*;
public class SubarraysWithKDifferentIntegers {
  static int atMost(int[] a,int k){Map<Integer,Integer>m=new HashMap<>();int l=0,n=0;for(int r=0;r<a.length;r++){m.put(a[r],m.getOrDefault(a[r],0)+1);while(m.size()>k){int x=a[l++];m.put(x,m.get(x)-1);if(m.get(x)==0)m.remove(x);}n+=r-l+1;}return n;}
  public static void main(String[] args) {
int[] a={1,2,1,2,3};int k=2;
System.out.println(atMost(a,k)-atMost(a,k-1));
  }
}`,
python: `def subarrays_k_distinct(a, k):
def at_most(limit):
    count, left, total = {}, 0, 0
    for right, x in enumerate(a):
        count[x] = count.get(x, 0) + 1
        while len(count) > limit:
            y = a[left]; count[y] -= 1; left += 1
            if count[y] == 0: del count[y]
        total += right - left + 1
    return total
return at_most(k) - at_most(k - 1)
print(subarrays_k_distinct([1, 2, 1, 2, 3], 2))`,
  },
  'sliding-window-12': {
java: `public class LongestOnesAfterReplacement {
  public static void main(String[] args) {
int[] a={1,0,1,1,0,1};int k=1,left=0,zeros=0,best=0;
for(int right=0;right<a.length;right++){if(a[right]==0)zeros++;while(zeros>k)if(a[left++]==0)zeros--;best=Math.max(best,right-left+1);}
System.out.println(best);
  }
}`,
python: `def longest_ones(a, k):
left, zeros, best = 0, 0, 0
for right, x in enumerate(a):
    if x == 0: zeros += 1
    while zeros > k:
        if a[left] == 0: zeros -= 1
        left += 1
    best = max(best, right - left + 1)
return best
print(longest_ones([1, 0, 1, 1, 0, 1], 1))`,
  },
  'sliding-window-13': {
java: `import java.util.*;
public class MaximumSumOfDistinctSubarrays {
  public static void main(String[] args) {
int[] a={1,5,4,2,9,9,9};int k=3;Map<Integer,Integer> count=new HashMap<>();long sum=0,best=0;
for(int i=0;i<a.length;i++){sum+=a[i];count.put(a[i],count.getOrDefault(a[i],0)+1);if(i>=k){int x=a[i-k];sum-=x;count.put(x,count.get(x)-1);if(count.get(x)==0)count.remove(x);}if(i>=k-1&&count.size()==k)best=Math.max(best,sum);}
System.out.println(best);
  }
}`,
python: `def max_distinct_sum(a, k):
count, total, best = {}, 0, 0
for i, x in enumerate(a):
    total += x; count[x] = count.get(x, 0) + 1
    if i >= k:
        old = a[i - k]; total -= old; count[old] -= 1
        if count[old] == 0: del count[old]
    if i >= k - 1 and len(count) == k: best = max(best, total)
return best
print(max_distinct_sum([1, 5, 4, 2, 9, 9, 9], 3))`,
  },
  'sliding-window-14': {
java: `import java.util.*;
public class RepeatedDNASequences {
  public static void main(String[] args) {
String s="AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT";Set<String> seen=new HashSet<>(),out=new LinkedHashSet<>();
for(int i=0;i+10<=s.length();i++){String part=s.substring(i,i+10);if(!seen.add(part))out.add(part);}
System.out.println(out);
  }
}`,
python: `def repeated_dna(s):
seen, out = set(), set()
for i in range(len(s) - 9):
    part = s[i:i + 10]
    if part in seen: out.add(part)
    seen.add(part)
return sorted(out)
print(repeated_dna("AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT"))`,
  },
  'sliding-window-15': {
java: `public class MinimumOperationsToReduceXToZero {
  public static void main(String[] args) {
int[] a={1,1,4,2,3};int x=5,total=0;for(int v:a)total+=v;int target=total-x,left=0,sum=0,best=-1;
if(target==0)best=0;
for(int right=0;right<a.length;right++){sum+=a[right];while(left<=right&&sum>target)sum-=a[left++];if(sum==target)best=Math.max(best,right-left+1);}
System.out.println(best<0?-1:a.length-best);
  }
}`,
python: `def min_operations(a, x):
target = sum(a) - x
if target == 0: return len(a)
left = total = best = 0
for right, value in enumerate(a):
    total += value
    while left <= right and total > target:
        total -= a[left]; left += 1
    if total == target: best = max(best, right - left + 1)
return -1 if best == 0 else len(a) - best
print(min_operations([1, 1, 4, 2, 3], 5))`,
  },
  'linked-lists-1': {
java: `public class ReverseLinkedList {
  static class Node { int val; Node next; Node(int v){val=v;} }
  static Node reverse(Node head){Node prev=null,cur=head;while(cur!=null){Node next=cur.next;cur.next=prev;prev=cur;cur=next;}return prev;}
  public static void main(String[] args) {
Node h=new Node(1);h.next=new Node(2);h.next.next=new Node(3);h.next.next.next=new Node(4);
for(Node n=reverse(h);n!=null;n=n.next)System.out.print(n.val+" ");
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def reverse(head):
prev = None
while head:
    nxt = head.next; head.next = prev; prev = head; head = nxt
return prev
head = Node(1, Node(2, Node(3, Node(4))))
node = reverse(head); out = []
while node: out.append(node.val); node = node.next
print(out)`,
  },
  'linked-lists-2': {
java: `public class MergeTwoSortedLists {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node a=new Node(1);a.next=new Node(2);a.next.next=new Node(4);Node b=new Node(1);b.next=new Node(3);b.next.next=new Node(4);
Node dummy=new Node(0),tail=dummy;
while(a!=null&&b!=null){if(a.val<b.val){tail.next=a;a=a.next;}else{tail.next=b;b=b.next;}tail=tail.next;}
tail.next=a==null?b:a;for(Node n=dummy.next;n!=null;n=n.next)System.out.print(n.val+" ");
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def merge(a, b):
dummy = tail = Node(0)
while a and b:
    if a.val < b.val: tail.next, a = a, a.next
    else: tail.next, b = b, b.next
    tail = tail.next
tail.next = a or b
return dummy.next
a = Node(1, Node(2, Node(4))); b = Node(1, Node(3, Node(4)))
node = merge(a, b); out = []
while node: out.append(node.val); node = node.next
print(out)`,
  },
  'linked-lists-3': {
java: `public class LinkedListCycle {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node a=new Node(3),b=new Node(2),c=new Node(0),d=new Node(-4);a.next=b;b.next=c;c.next=d;d.next=b;
Node slow=a,fast=a;boolean cycle=false;
while(fast!=null&&fast.next!=null){slow=slow.next;fast=fast.next.next;if(slow==fast){cycle=true;break;}}
System.out.println(cycle);
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def has_cycle(head):
slow = fast = head
while fast and fast.next:
    slow, fast = slow.next, fast.next.next
    if slow is fast: return True
return False
a = Node(3); b = Node(2); c = Node(0); d = Node(-4)
a.next = b; b.next = c; c.next = d; d.next = b
print(has_cycle(a))`,
  },
  'linked-lists-4': {
java: `public class LinkedListCycleII {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node a=new Node(3),b=new Node(2),c=new Node(0),d=new Node(-4);a.next=b;b.next=c;c.next=d;d.next=b;
Node slow=a,fast=a;while(fast!=null&&fast.next!=null){slow=slow.next;fast=fast.next.next;if(slow==fast)break;}
if(fast==null||fast.next==null){System.out.println("none");return;}slow=a;while(slow!=fast){slow=slow.next;fast=fast.next;}
System.out.println(slow.val);
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def cycle_start(head):
slow = fast = head
while fast and fast.next:
    slow, fast = slow.next, fast.next.next
    if slow is fast:
        slow = head
        while slow is not fast: slow, fast = slow.next, fast.next
        return slow
return None
a = Node(3); b = Node(2); c = Node(0); d = Node(-4)
a.next = b; b.next = c; c.next = d; d.next = b
print(cycle_start(a).val)`,
  },
  'linked-lists-5': {
java: `public class RemoveNthNodeFromEnd {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node h=new Node(1);h.next=new Node(2);h.next.next=new Node(3);h.next.next.next=new Node(4);h.next.next.next.next=new Node(5);int n=2;
Node dummy=new Node(0);dummy.next=h;Node fast=dummy,slow=dummy;
for(int i=0;i<n;i++)fast=fast.next;while(fast.next!=null){fast=fast.next;slow=slow.next;}slow.next=slow.next.next;
for(Node p=dummy.next;p!=null;p=p.next)System.out.print(p.val+" ");
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def remove_nth(head, n):
dummy = Node(0, head); fast = slow = dummy
for _ in range(n): fast = fast.next
while fast.next: fast, slow = fast.next, slow.next
slow.next = slow.next.next
return dummy.next
head = Node(1, Node(2, Node(3, Node(4, Node(5)))))
node = remove_nth(head, 2); out = []
while node: out.append(node.val); node = node.next
print(out)`,
  },
  'linked-lists-6': {
java: `public class MiddleOfTheLinkedList {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node h=new Node(1);h.next=new Node(2);h.next.next=new Node(3);h.next.next.next=new Node(4);h.next.next.next.next=new Node(5);
Node slow=h,fast=h;while(fast!=null&&fast.next!=null){slow=slow.next;fast=fast.next.next;}
System.out.println(slow.val);
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def middle(head):
slow = fast = head
while fast and fast.next: slow, fast = slow.next, fast.next.next
return slow
head = Node(1, Node(2, Node(3, Node(4, Node(5)))))
print(middle(head).val)`,
  },
  'linked-lists-7': {
java: `public class PalindromeLinkedList {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node h=new Node(1);h.next=new Node(2);h.next.next=new Node(2);h.next.next.next=new Node(1);
int[] a=new int[4];int n=0;for(Node p=h;p!=null;p=p.next)a[n++]=p.val;boolean ok=true;
for(int i=0;i<n/2;i++)if(a[i]!=a[n-1-i])ok=false;
System.out.println(ok);
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def is_palindrome(head):
values = []
while head: values.append(head.val); head = head.next
return values == values[::-1]
head = Node(1, Node(2, Node(2, Node(1))))
print(is_palindrome(head))`,
  },
  'linked-lists-8': {
java: `public class IntersectionOfTwoLinkedLists {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node shared=new Node(8);shared.next=new Node(5);Node a=new Node(4);a.next=new Node(1);a.next.next=shared;
Node b=new Node(5);b.next=new Node(6);b.next.next=new Node(1);b.next.next.next=shared;Node x=a,y=b;
while(x!=y){x=x==null?b:x.next;y=y==null?a:y.next;}
System.out.println(x==null?"none":x.val);
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def intersection(a, b):
x, y = a, b
while x is not y:
    x = x.next if x else b
    y = y.next if y else a
return x
shared = Node(8, Node(5)); a = Node(4, Node(1, shared)); b = Node(5, Node(6, Node(1, shared)))
print(intersection(a, b).val)`,
  },
  'linked-lists-9': {
java: `public class AddTwoNumbers {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node a=new Node(2);a.next=new Node(4);a.next.next=new Node(3);Node b=new Node(5);b.next=new Node(6);b.next.next=new Node(4);
Node dummy=new Node(0),tail=dummy;int carry=0;
while(a!=null||b!=null||carry>0){int sum=carry+(a==null?0:a.val)+(b==null?0:b.val);tail.next=new Node(sum%10);tail=tail.next;carry=sum/10;if(a!=null)a=a.next;if(b!=null)b=b.next;}
for(Node p=dummy.next;p!=null;p=p.next)System.out.print(p.val+" ");
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def add_numbers(a, b):
dummy = tail = Node(0); carry = 0
while a or b or carry:
    total = carry + (a.val if a else 0) + (b.val if b else 0)
    tail.next = Node(total % 10); tail = tail.next; carry = total // 10
    a = a.next if a else None; b = b.next if b else None
return dummy.next
a = Node(2, Node(4, Node(3))); b = Node(5, Node(6, Node(4)))
node = add_numbers(a, b); out = []
while node: out.append(node.val); node = node.next
print(out)`,
  },
  'linked-lists-10': {
java: `public class ReorderList {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node h=new Node(1);h.next=new Node(2);h.next.next=new Node(3);h.next.next.next=new Node(4);h.next.next.next.next=new Node(5);
Node slow=h,fast=h;while(fast.next!=null&&fast.next.next!=null){slow=slow.next;fast=fast.next.next;}Node b=slow.next;slow.next=null;Node prev=null;
while(b!=null){Node n=b.next;b.next=prev;prev=b;b=n;}Node a=h;b=prev;
while(b!=null){Node x=a.next,y=b.next;a.next=b;b.next=x;a=x;b=y;}
for(Node p=h;p!=null;p=p.next)System.out.print(p.val+" ");
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def reorder(head):
if not head or not head.next: return head
slow = fast = head
while fast.next and fast.next.next: slow, fast = slow.next, fast.next.next
second, slow.next, prev = slow.next, None, None
while second:
    nxt = second.next; second.next = prev; prev = second; second = nxt
first, second = head, prev
while second:
    a, b = first.next, second.next; first.next = second; second.next = a
    first, second = a, b
return head
head = Node(1, Node(2, Node(3, Node(4, Node(5)))))
node = reorder(head); out = []
while node: out.append(node.val); node = node.next
print(out)`,
  },
  'linked-lists-11': {
java: `public class SwapNodesInPairs {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node h=new Node(1);h.next=new Node(2);h.next.next=new Node(3);h.next.next.next=new Node(4);Node dummy=new Node(0);dummy.next=h;Node p=dummy;
while(p.next!=null&&p.next.next!=null){Node a=p.next,b=a.next;a.next=b.next;b.next=a;p.next=b;p=a;}
for(Node n=dummy.next;n!=null;n=n.next)System.out.print(n.val+" ");
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def swap_pairs(head):
dummy = Node(0, head); prev = dummy
while prev.next and prev.next.next:
    a, b = prev.next, prev.next.next
    a.next = b.next; b.next = a; prev.next = b; prev = a
return dummy.next
head = Node(1, Node(2, Node(3, Node(4))))
node = swap_pairs(head); out = []
while node: out.append(node.val); node = node.next
print(out)`,
  },
  'linked-lists-12': {
java: `public class RotateList {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node h=new Node(1);h.next=new Node(2);h.next.next=new Node(3);h.next.next.next=new Node(4);h.next.next.next.next=new Node(5);
int k=2,n=1;Node tail=h;while(tail.next!=null){tail=tail.next;n++;}k%=n;if(k>0){tail.next=h;for(int i=0;i<n-k;i++)tail=tail.next;h=tail.next;tail.next=null;}
for(Node p=h;p!=null;p=p.next)System.out.print(p.val+" ");
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def rotate(head, k):
if not head: return head
tail, length = head, 1
while tail.next: tail = tail.next; length += 1
k %= length
if not k: return head
tail.next = head
for _ in range(length - k): tail = tail.next
head, tail.next = tail.next, None
return head
head = Node(1, Node(2, Node(3, Node(4, Node(5)))))
node = rotate(head, 2); out = []
while node: out.append(node.val); node = node.next
print(out)`,
  },
  'linked-lists-13': {
java: `public class RemoveDuplicatesFromSortedList {
  static class Node { int val; Node next; Node(int v){val=v;} }
  public static void main(String[] args) {
Node h=new Node(1);h.next=new Node(1);h.next.next=new Node(2);h.next.next.next=new Node(3);h.next.next.next.next=new Node(3);
for(Node p=h;p!=null&&p.next!=null;)if(p.val==p.next.val)p.next=p.next.next;else p=p.next;
for(Node p=h;p!=null;p=p.next)System.out.print(p.val+" ");
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def dedupe(head):
node = head
while node and node.next:
    if node.val == node.next.val: node.next = node.next.next
    else: node = node.next
return head
head = Node(1, Node(1, Node(2, Node(3, Node(3)))))
node = dedupe(head); out = []
while node: out.append(node.val); node = node.next
print(out)`,
  },
  'linked-lists-14': {
java: `public class SortList {
  static class Node { int val; Node next; Node(int v){val=v;} }
  static Node sort(Node h){if(h==null||h.next==null)return h;Node slow=h,fast=h.next;while(fast!=null&&fast.next!=null){slow=slow.next;fast=fast.next.next;}Node b=slow.next;slow.next=null;return merge(sort(h),sort(b));}
  static Node merge(Node a,Node b){Node d=new Node(0),p=d;while(a!=null&&b!=null){if(a.val<b.val){p.next=a;a=a.next;}else{p.next=b;b=b.next;}p=p.next;}p.next=a==null?b:a;return d.next;}
  public static void main(String[] args) {
Node h=new Node(4);h.next=new Node(2);h.next.next=new Node(1);h.next.next.next=new Node(3);
for(Node p=sort(h);p!=null;p=p.next)System.out.print(p.val+" ");
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def sort_list(head):
if not head or not head.next: return head
slow, fast = head, head.next
while fast and fast.next: slow, fast = slow.next, fast.next.next
second, slow.next = slow.next, None
a, b = sort_list(head), sort_list(second)
dummy = tail = Node(0)
while a and b:
    if a.val < b.val: tail.next, a = a, a.next
    else: tail.next, b = b, b.next
    tail = tail.next
tail.next = a or b
return dummy.next
head = Node(4, Node(2, Node(1, Node(3))))
node = sort_list(head); out = []
while node: out.append(node.val); node = node.next
print(out)`,
  },
  'linked-lists-15': {
java: `public class ReverseNodesInKGroup {
  static class Node { int val; Node next; Node(int v){val=v;} }
  static Node reverse(Node h,int k){Node dummy=new Node(0);dummy.next=h;Node prev=dummy;
while(true){Node end=prev;for(int i=0;i<k&&end!=null;i++)end=end.next;if(end==null)break;Node next=end.next,cur=prev.next,back=next;
  while(cur!=next){Node n=cur.next;cur.next=back;back=cur;cur=n;}Node old=prev.next;prev.next=end;prev=old;}return dummy.next;}
  public static void main(String[] args) {
Node h=new Node(1);h.next=new Node(2);h.next.next=new Node(3);h.next.next.next=new Node(4);h.next.next.next.next=new Node(5);
for(Node p=reverse(h,2);p!=null;p=p.next)System.out.print(p.val+" ");
  }
}`,
python: `class Node:
def __init__(self, val, next=None): self.val, self.next = val, next
def reverse_k(head, k):
dummy = Node(0, head); prev = dummy
while True:
    end = prev
    for _ in range(k): end = end.next if end else None
    if not end: break
    after, cur, back = end.next, prev.next, end.next
    while cur is not after:
        nxt = cur.next; cur.next = back; back = cur; cur = nxt
    old = prev.next; prev.next = end; prev = old
return dummy.next
head = Node(1, Node(2, Node(3, Node(4, Node(5)))))
node = reverse_k(head, 2); out = []
while node: out.append(node.val); node = node.next
print(out)`,
  },
};

const TOPIC_IDS = ['arrays', 'strings', 'hashing', 'two-pointers', 'sliding-window', 'linked-lists'];

function formatPython(source: string): string {
  let inClass = false;
  let inBody = false;
  return source.split('\n').map((line) => {
    if (line.trimEnd() === 'class Node:') {
      inClass = true;
      return line;
    }
    if (inClass && line.startsWith('def __init__')) {
      inClass = false;
      return `    ${line}`;
    }
    if (line.startsWith('def ') && !inBody) {
      inBody = true;
      return line;
    }
    if (inBody && /^(head|a|b|shared)\s*=|^node = (reverse|merge|remove_nth|reorder|swap_pairs|rotate|dedupe|sort_list|reverse_k)\(|^while node:|^print\(/.test(line)) {
      inBody = false;
    }
    return inBody ? `    ${line}` : line;
  }).join('\n');
}

export function getProblemLanguageSolutionA(
  problemId: string,
  language: 'java' | 'python',
): string | undefined {
  for (const topicId of TOPIC_IDS) {
    const topic = TOPICS.find((item) => item.id === topicId);
    if (topic?.problems.some((problem) => problem.id === problemId)) {
      const source = SOLUTIONS[problemId]?.[language];
      return language === 'python' && source ? formatPython(source) : source;
    }
  }
  return undefined;
}
