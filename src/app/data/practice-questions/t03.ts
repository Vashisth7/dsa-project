import { PracticeTopicGroup } from './types';

export const TOPICS_03: PracticeTopicGroup[] = [
  {
    id: 'strings',
    order: 3,
    title: 'Strings',
    icon: '""',
    description: 'Palindromes, anagrams, compression, parsing, and pattern matching.',
    questions: [
      {
        id: 'str-1',
        title: 'Reverse a string.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Swap characters symmetrically from both ends toward the center using two pointers. In Python, strings are immutable so convert to a list (or slice s[::-1]) to return the reversed string.',
        sampleInput: 's = "hello"',
        sampleOutput: '"olleh"',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) in-place / O(n) immutable',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <utility>
using namespace std;

string reverseString(string s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) swap(s[l++], s[r--]);
    return s;
}

int main() {
    string s = "hello";
    cout << reverseString(s) << endl;
    return 0;
}`,
          java: `public class Main {
    static String reverseString(String s) {
        char[] ch = s.toCharArray();
        int l = 0, r = ch.length - 1;
        while (l < r) {
            char t = ch[l];
            ch[l++] = ch[r];
            ch[r--] = t;
        }
        return new String(ch);
    }

    public static void main(String[] args) {
        String s = "hello";
        System.out.println(reverseString(s));
    }
}`,
          python: `def reverse_string(s):
    return s[::-1]


if __name__ == "__main__":
    s = "hello"
    print(reverse_string(s))`,
        },
      },
      {
        id: 'str-2',
        title: 'Check if a string is a palindrome.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Compare characters from the left and right ends moving inward. If any pair differs, it is not a palindrome; if the pointers cross without mismatch, it is.',
        sampleInput: 's = "racecar", s = "hello"',
        sampleOutput: 'true, false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

bool isPalindrome(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (s[l++] != s[r--]) return false;
    }
    return true;
}

int main() {
    cout << boolalpha << isPalindrome("racecar") << endl;
    cout << boolalpha << isPalindrome("hello") << endl;
    return 0;
}`,
          java: `public class Main {
    static boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            if (s.charAt(l++) != s.charAt(r--)) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("racecar"));
        System.out.println(isPalindrome("hello"));
    }
}`,
          python: `def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        if s[l] != s[r]:
            return False
        l += 1
        r -= 1
    return True


if __name__ == "__main__":
    print(is_palindrome("racecar"))
    print(is_palindrome("hello"))`,
        },
      },
      {
        id: 'str-3',
        title: 'Check if two strings are anagrams.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Two strings are anagrams if they have identical character frequencies. Increment counts for characters in the first string and decrement for the second; all counts must end at zero.',
        sampleInput: '("listen", "silent"), ("hello", "world")',
        sampleOutput: 'true, false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k) (alphabet size)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

bool areAnagrams(const string& s, const string& t) {
    if (s.size() != t.size()) return false;
    unordered_map<char, int> freq;
    for (int i = 0; i < (int)s.size(); i++) {
        freq[s[i]]++;
        freq[t[i]]--;
    }
    for (const auto& entry : freq) {
        if (entry.second != 0) return false;
    }
    return true;
}

int main() {
    cout << boolalpha << areAnagrams("listen", "silent") << endl;
    cout << boolalpha << areAnagrams("hello", "world") << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static boolean areAnagrams(String s, String t) {
        if (s.length() != t.length()) return false;
        Map<Character, Integer> freq = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            freq.merge(s.charAt(i), 1, Integer::sum);
            freq.merge(t.charAt(i), -1, Integer::sum);
        }
        for (int cnt : freq.values()) {
            if (cnt != 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(areAnagrams("listen", "silent"));
        System.out.println(areAnagrams("hello", "world"));
    }
}`,
          python: `from collections import Counter


def are_anagrams(s, t):
    return len(s) == len(t) and Counter(s) == Counter(t)


if __name__ == "__main__":
    print(are_anagrams("listen", "silent"))
    print(are_anagrams("hello", "world"))`,
        },
      },
      {
        id: 'str-4',
        title: 'Find the first non-repeating character in a string.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Make one pass to count the frequency of every character, then make a second pass in original string order and return the first character with frequency 1.',
        sampleInput: 's = "leetcode"',
        sampleOutput: 'Index: 0',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k) (alphabet size)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int firstUniqueChar(const string& s) {
    unordered_map<char, int> freq;
    for (char c : s) freq[c]++;
    for (int i = 0; i < (int)s.size(); i++) {
        if (freq[s[i]] == 1) return i;
    }
    return -1;
}

int main() {
    string s = "leetcode";
    int idx = firstUniqueChar(s);
    cout << "Index: " << idx << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int firstUniqueChar(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);
        for (int i = 0; i < s.length(); i++) {
            if (freq.get(s.charAt(i)) == 1) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        String s = "leetcode";
        System.out.println("Index: " + firstUniqueChar(s));
    }
}`,
          python: `from collections import Counter


def first_unique_char(s):
    freq = Counter(s)
    for i, c in enumerate(s):
        if freq[c] == 1:
            return i
    return -1


if __name__ == "__main__":
    s = "leetcode"
    print("Index:", first_unique_char(s))`,
        },
      },
      {
        id: 'str-5',
        title: 'Count the frequency of characters in a string.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Iterate through the string once and increment each character\'s counter in a hash map (or Counter in Python).',
        sampleInput: 's = "banana"',
        sampleOutput: '{b: 1, a: 3, n: 2}',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k) (unique characters)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

unordered_map<char, int> charFrequency(const string& s) {
    unordered_map<char, int> freq;
    for (char c : s) freq[c]++;
    return freq;
}

int main() {
    string s = "banana";
    unordered_map<char, int> freq = charFrequency(s);
    for (const auto& entry : freq) {
        cout << entry.first << ": " << entry.second << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static Map<Character, Integer> charFrequency(String s) {
        Map<Character, Integer> freq = new LinkedHashMap<>();
        for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);
        return freq;
    }

    public static void main(String[] args) {
        String s = "banana";
        System.out.println(charFrequency(s));
    }
}`,
          python: `from collections import Counter


def char_frequency(s):
    return dict(Counter(s))


if __name__ == "__main__":
    s = "banana"
    print(char_frequency(s))`,
        },
      },
      {
        id: 'str-6',
        title: 'Remove duplicates from a string.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Keep a hash set of characters already emitted. Append each character to the result only the first time it is seen, preserving original order.',
        sampleInput: 's = "programming"',
        sampleOutput: '"progamin"',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k) (unique characters)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <unordered_set>
using namespace std;

string removeDuplicates(const string& s) {
    unordered_set<char> seen;
    string out;
    for (char c : s) {
        if (seen.insert(c).second) out.push_back(c);
    }
    return out;
}

int main() {
    string s = "programming";
    cout << removeDuplicates(s) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static String removeDuplicates(String s) {
        Set<Character> seen = new HashSet<>();
        StringBuilder out = new StringBuilder();
        for (char c : s.toCharArray()) {
            if (seen.add(c)) out.append(c);
        }
        return out.toString();
    }

    public static void main(String[] args) {
        String s = "programming";
        System.out.println(removeDuplicates(s));
    }
}`,
          python: `def remove_duplicates(s):
    seen = set()
    out = []
    for c in s:
        if c not in seen:
            seen.add(c)
            out.append(c)
    return ''.join(out)


if __name__ == "__main__":
    s = "programming"
    print(remove_duplicates(s))`,
        },
      },
      {
        id: 'str-7',
        title: 'Check if a string is a rotation of another string.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'If s1 and s2 have equal lengths, every possible rotation of s1 appears as a contiguous substring of s1 + s1. Checking substring containment solves it cleanly.',
        sampleInput: '("waterbottle", "erbottlewat"), ("hello", "world")',
        sampleOutput: 'true, false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

bool isRotation(const string& s1, const string& s2) {
    if (s1.size() != s2.size()) return false;
    return (s1 + s1).find(s2) != string::npos;
}

int main() {
    cout << boolalpha << isRotation("waterbottle", "erbottlewat") << endl;
    cout << boolalpha << isRotation("hello", "world") << endl;
    return 0;
}`,
          java: `public class Main {
    static boolean isRotation(String s1, String s2) {
        if (s1.length() != s2.length()) return false;
        return (s1 + s1).contains(s2);
    }

    public static void main(String[] args) {
        System.out.println(isRotation("waterbottle", "erbottlewat"));
        System.out.println(isRotation("hello", "world"));
    }
}`,
          python: `def is_rotation(s1, s2):
    return len(s1) == len(s2) and s2 in (s1 + s1)


if __name__ == "__main__":
    print(is_rotation("waterbottle", "erbottlewat"))
    print(is_rotation("hello", "world"))`,
        },
      },
      {
        id: 'str-8',
        title: 'Find the longest common prefix among an array of strings.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Compare characters column by column across all strings against the first string. Stop immediately when any string ends or mismatches and return the matched prefix.',
        sampleInput: 'strs[] = ["flower", "flow", "flight"]',
        sampleOutput: '"fl"',
        timeComplexity: 'O(S) (total characters)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

string longestCommonPrefix(const vector<string>& strs) {
    if (strs.empty()) return "";
    for (int i = 0; i < (int)strs[0].size(); i++) {
        char c = strs[0][i];
        for (int j = 1; j < (int)strs.size(); j++) {
            if (i >= (int)strs[j].size() || strs[j][i] != c)
                return strs[0].substr(0, i);
        }
    }
    return strs[0];
}

int main() {
    vector<string> strs = {"flower", "flow", "flight"};
    cout << longestCommonPrefix(strs) << endl;
    return 0;
}`,
          java: `public class Main {
    static String longestCommonPrefix(String[] strs) {
        if (strs.length == 0) return "";
        for (int i = 0; i < strs[0].length(); i++) {
            char c = strs[0].charAt(i);
            for (int j = 1; j < strs.length; j++) {
                if (i >= strs[j].length() || strs[j].charAt(i) != c)
                    return strs[0].substring(0, i);
            }
        }
        return strs[0];
    }

    public static void main(String[] args) {
        String[] strs = {"flower", "flow", "flight"};
        System.out.println(longestCommonPrefix(strs));
    }
}`,
          python: `def longest_common_prefix(strs):
    if not strs:
        return ""
    for i, c in enumerate(strs[0]):
        for s in strs[1:]:
            if i >= len(s) or s[i] != c:
                return strs[0][:i]
    return strs[0]


if __name__ == "__main__":
    strs = ["flower", "flow", "flight"]
    print(longest_common_prefix(strs))`,
        },
      },
      {
        id: 'str-9',
        title: 'Implement string compression (e.g., "aaabbc" → "a3b2c1").',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Scan consecutive runs of identical characters while counting each run length. Append each character followed by its count into a buffer, building the run-length encoded string in one pass.',
        sampleInput: 's = "aaabbc"',
        sampleOutput: '"a3b2c1"',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

string compressString(const string& s) {
    if (s.empty()) return "";
    string out;
    int i = 0, n = s.size();
    while (i < n) {
        int j = i;
        while (j < n && s[j] == s[i]) j++;
        out.push_back(s[i]);
        out += to_string(j - i);
        i = j;
    }
    return out;
}

int main() {
    string s = "aaabbc";
    cout << compressString(s) << endl;
    return 0;
}`,
          java: `public class Main {
    static String compressString(String s) {
        if (s.isEmpty()) return "";
        StringBuilder out = new StringBuilder();
        int i = 0, n = s.length();
        while (i < n) {
            int j = i;
            while (j < n && s.charAt(j) == s.charAt(i)) j++;
            out.append(s.charAt(i)).append(j - i);
            i = j;
        }
        return out.toString();
    }

    public static void main(String[] args) {
        String s = "aaabbc";
        System.out.println(compressString(s));
    }
}`,
          python: `def compress_string(s):
    if not s:
        return ""
    out = []
    i, n = 0, len(s)
    while i < n:
        j = i
        while j < n and s[j] == s[i]:
            j += 1
        out.append(f"{s[i]}{j - i}")
        i = j
    return ''.join(out)


if __name__ == "__main__":
    s = "aaabbc"
    print(compress_string(s))`,
        },
      },
      {
        id: 'str-10',
        title: 'Check if a string contains only digits.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Ensure the string is non-empty and verify every character falls within ASCII digits \'0\' through \'9\' (avoiding locale quirks of some helpers).',
        sampleInput: 's = "123456", s = "12a456"',
        sampleOutput: 'true, false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

bool isOnlyDigits(const string& s) {
    if (s.empty()) return false;
    for (unsigned char c : s) {
        if (c < '0' || c > '9') return false;
    }
    return true;
}

int main() {
    cout << boolalpha << isOnlyDigits("123456") << endl;
    cout << boolalpha << isOnlyDigits("12a456") << endl;
    return 0;
}`,
          java: `public class Main {
    static boolean isOnlyDigits(String s) {
        if (s.isEmpty()) return false;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c < '0' || c > '9') return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isOnlyDigits("123456"));
        System.out.println(isOnlyDigits("12a456"));
    }
}`,
          python: `def is_only_digits(s):
    return bool(s) and all('0' <= c <= '9' for c in s)


if __name__ == "__main__":
    print(is_only_digits("123456"))
    print(is_only_digits("12a456"))`,
        },
      },
      {
        id: 'str-11',
        title: 'Find all permutations of a string.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Use backtracking: fix each position idx by swapping it with every index i >= idx, recurse for idx + 1, and swap back to restore state for the next branch.',
        sampleInput: 's = "abc"',
        sampleOutput: '["abc", "acb", "bac", "bca", "cba", "cab"]',
        timeComplexity: 'O(n · n!)',
        spaceComplexity: 'O(n) recursion stack',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

void permuteHelper(string& s, int idx, vector<string>& res) {
    if (idx == (int)s.size()) {
        res.push_back(s);
        return;
    }
    for (int i = idx; i < (int)s.size(); i++) {
        swap(s[idx], s[i]);
        permuteHelper(s, idx + 1, res);
        swap(s[idx], s[i]);
    }
}

vector<string> permutations(string s) {
    vector<string> res;
    permuteHelper(s, 0, res);
    return res;
}

int main() {
    vector<string> res = permutations("abc");
    for (const string& p : res) {
        cout << p << " ";
    }
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void permuteHelper(char[] ch, int idx, List<String> res) {
        if (idx == ch.length) {
            res.add(new String(ch));
            return;
        }
        for (int i = idx; i < ch.length; i++) {
            char t = ch[idx];
            ch[idx] = ch[i];
            ch[i] = t;
            permuteHelper(ch, idx + 1, res);
            t = ch[idx];
            ch[idx] = ch[i];
            ch[i] = t;
        }
    }

    static List<String> permutations(String s) {
        List<String> res = new ArrayList<>();
        permuteHelper(s.toCharArray(), 0, res);
        return res;
    }

    public static void main(String[] args) {
        System.out.println(permutations("abc"));
    }
}`,
          python: `def permutations(s):
    chars = list(s)
    res = []

    def backtrack(idx):
        if idx == len(chars):
            res.append(''.join(chars))
            return
        for i in range(idx, len(chars)):
            chars[idx], chars[i] = chars[i], chars[idx]
            backtrack(idx + 1)
            chars[idx], chars[i] = chars[i], chars[idx]

    backtrack(0)
    return res


if __name__ == "__main__":
    print(permutations("abc"))`,
        },
      },
      {
        id: 'str-12',
        title: 'Check if one string is a subsequence of another.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Advance pointer j across the target text t while matching pointer i on pattern s. Increment i whenever s[i] == t[j]; s is a subsequence if i reaches the end of s.',
        sampleInput: 's = "abc", t = "ahbgdc"; s = "axc", t = "ahbgdc"',
        sampleOutput: 'true, false',
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

bool isSubsequence(const string& s, const string& t) {
    int i = 0, j = 0;
    while (i < (int)s.size() && j < (int)t.size()) {
        if (s[i] == t[j]) i++;
        j++;
    }
    return i == (int)s.size();
}

int main() {
    cout << boolalpha << isSubsequence("abc", "ahbgdc") << endl;
    cout << boolalpha << isSubsequence("axc", "ahbgdc") << endl;
    return 0;
}`,
          java: `public class Main {
    static boolean isSubsequence(String s, String t) {
        int i = 0, j = 0;
        while (i < s.length() && j < t.length()) {
            if (s.charAt(i) == t.charAt(j)) i++;
            j++;
        }
        return i == s.length();
    }

    public static void main(String[] args) {
        System.out.println(isSubsequence("abc", "ahbgdc"));
        System.out.println(isSubsequence("axc", "ahbgdc"));
    }
}`,
          python: `def is_subsequence(s, t):
    i = j = 0
    while i < len(s) and j < len(t):
        if s[i] == t[j]:
            i += 1
        j += 1
    return i == len(s)


if __name__ == "__main__":
    print(is_subsequence("abc", "ahbgdc"))
    print(is_subsequence("axc", "ahbgdc"))`,
        },
      },
      {
        id: 'str-13',
        title: 'Find the longest palindromic substring.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Every palindrome expands symmetrically around its center (either a single character for odd length or a gap between two characters for even length). Expand around all 2n - 1 centers and keep the longest span.',
        sampleInput: 's = "babad", s = "cbbd"',
        sampleOutput: '"bab", "bb"',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

string longestPalindrome(const string& s) {
    int n = s.size(), start = 0, bestLen = 0;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) {
            l--;
            r++;
        }
        if (r - l - 1 > bestLen) {
            bestLen = r - l - 1;
            start = l + 1;
        }
    };
    for (int i = 0; i < n; i++) {
        expand(i, i);       // odd length
        expand(i, i + 1);   // even length
    }
    return s.substr(start, bestLen);
}

int main() {
    cout << longestPalindrome("babad") << endl;
    cout << longestPalindrome("cbbd") << endl;
    return 0;
}`,
          java: `public class Main {
    static String longestPalindrome(String s) {
        int n = s.length(), start = 0, bestLen = 0;
        for (int i = 0; i < n; i++) {
            for (int offset = 0; offset <= 1; offset++) {
                int l = i, r = i + offset;
                while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) {
                    l--;
                    r++;
                }
                if (r - l - 1 > bestLen) {
                    bestLen = r - l - 1;
                    start = l + 1;
                }
            }
        }
        return s.substring(start, start + bestLen);
    }

    public static void main(String[] args) {
        System.out.println(longestPalindrome("babad"));
        System.out.println(longestPalindrome("cbbd"));
    }
}`,
          python: `def longest_palindrome(s):
    n = len(s)
    start = best_len = 0

    def expand(l, r):
        nonlocal start, best_len
        while l >= 0 and r < n and s[l] == s[r]:
            l -= 1
            r += 1
        if r - l - 1 > best_len:
            best_len = r - l - 1
            start = l + 1

    for i in range(n):
        expand(i, i)
        expand(i, i + 1)
    return s[start:start + best_len]


if __name__ == "__main__":
    print(longest_palindrome("babad"))
    print(longest_palindrome("cbbd"))`,
        },
      },
      {
        id: 'str-14',
        title: 'Convert a string to an integer (atoi implementation).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Skip leading whitespace, parse an optional \'+\' or \'-\' sign, and accumulate consecutive digits while clamping to the 32-bit signed integer range [INT_MIN, INT_MAX] to prevent overflow.',
        sampleInput: 's = "   -42", s = "4193 with words"',
        sampleOutput: '-42, 4193',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <climits>
#include <iostream>
#include <string>
using namespace std;

int myAtoi(const string& s) {
    int i = 0, n = s.size();
    while (i < n && s[i] == ' ') i++;
    int sign = 1;
    if (i < n && (s[i] == '+' || s[i] == '-')) {
        sign = (s[i++] == '-') ? -1 : 1;
    }
    long long res = 0;
    while (i < n && s[i] >= '0' && s[i] <= '9') {
        res = res * 10 + (s[i++] - '0');
        if (sign * res >= INT_MAX) return INT_MAX;
        if (sign * res <= INT_MIN) return INT_MIN;
    }
    return (int)(sign * res);
}

int main() {
    cout << myAtoi("   -42") << endl;
    cout << myAtoi("4193 with words") << endl;
    return 0;
}`,
          java: `public class Main {
    static int myAtoi(String s) {
        int i = 0, n = s.length();
        while (i < n && s.charAt(i) == ' ') i++;
        int sign = 1;
        if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) {
            sign = (s.charAt(i++) == '-') ? -1 : 1;
        }
        long res = 0;
        while (i < n && s.charAt(i) >= '0' && s.charAt(i) <= '9') {
            res = res * 10 + (s.charAt(i++) - '0');
            if (sign * res >= Integer.MAX_VALUE) return Integer.MAX_VALUE;
            if (sign * res <= Integer.MIN_VALUE) return Integer.MIN_VALUE;
        }
        return (int) (sign * res);
    }

    public static void main(String[] args) {
        System.out.println(myAtoi("   -42"));
        System.out.println(myAtoi("4193 with words"));
    }
}`,
          python: `def my_atoi(s):
    INT_MAX, INT_MIN = 2**31 - 1, -2**31
    i, n = 0, len(s)
    while i < n and s[i] == ' ':
        i += 1
    sign = 1
    if i < n and s[i] in ('+', '-'):
        sign = -1 if s[i] == '-' else 1
        i += 1
    res = 0
    while i < n and '0' <= s[i] <= '9':
        res = res * 10 + (ord(s[i]) - ord('0'))
        i += 1
    return max(INT_MIN, min(INT_MAX, sign * res))


if __name__ == "__main__":
    print(my_atoi("   -42"))
    print(my_atoi("4193 with words"))`,
        },
      },
      {
        id: 'str-15',
        title: 'Find the first occurrence of a substring (pattern matching).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'KMP builds the Longest Prefix Suffix (LPS) array for the pattern so mismatches skip redundant re-comparisons, finding the first occurrence in guaranteed linear time.',
        sampleInput: 'text = "ababcabcabababd", pat = "ababd"',
        sampleOutput: 'Found at index: 10',
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(m)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int findPatternKMP(const string& text, const string& pat) {
    int n = text.size(), m = pat.size();
    if (m == 0) return 0;
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (pat[i] == pat[len]) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (text[i] == pat[j]) {
            i++;
            j++;
        }
        if (j == m) return i - j;
        if (i < n && text[i] != pat[j]) {
            if (j > 0) j = lps[j - 1];
            else i++;
        }
    }
    return -1;
}

int main() {
    string text = "ababcabcabababd";
    string pat = "ababd";
    cout << "Found at index: " << findPatternKMP(text, pat) << endl;
    return 0;
}`,
          java: `public class Main {
    static int findPatternKMP(String text, String pat) {
        int n = text.length(), m = pat.length();
        if (m == 0) return 0;
        int[] lps = new int[m];
        for (int i = 1, len = 0; i < m; ) {
            if (pat.charAt(i) == pat.charAt(len)) lps[i++] = ++len;
            else if (len > 0) len = lps[len - 1];
            else lps[i++] = 0;
        }
        for (int i = 0, j = 0; i < n; ) {
            if (text.charAt(i) == pat.charAt(j)) {
                i++;
                j++;
            }
            if (j == m) return i - j;
            if (i < n && text.charAt(i) != pat.charAt(j)) {
                if (j > 0) j = lps[j - 1];
                else i++;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        String text = "ababcabcabababd";
        String pat = "ababd";
        System.out.println("Found at index: " + findPatternKMP(text, pat));
    }
}`,
          python: `def find_pattern_kmp(text, pat):
    n, m = len(text), len(pat)
    if m == 0:
        return 0
    lps = [0] * m
    i, length = 1, 0
    while i < m:
        if pat[i] == pat[length]:
            length += 1
            lps[i] = length
            i += 1
        elif length > 0:
            length = lps[length - 1]
        else:
            i += 1
    i = j = 0
    while i < n:
        if text[i] == pat[j]:
            i += 1
            j += 1
        if j == m:
            return i - j
        if i < n and text[i] != pat[j]:
            if j > 0:
                j = lps[j - 1]
            else:
                i += 1
    return -1


if __name__ == "__main__":
    text = "ababcabcabababd"
    pat = "ababd"
    print("Found at index:", find_pattern_kmp(text, pat))`,
        },
      },
      {
        id: 'str-16',
        title: 'Check if a string is a valid palindrome (ignoring non-alphanumeric).',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Use two pointers starting at opposite ends, advancing each past any non-alphanumeric character and comparing the remaining characters case-insensitively.',
        sampleInput: 's = "A man, a plan, a canal: Panama", s = "race a car"',
        sampleOutput: 'true, false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <cctype>
#include <iostream>
#include <string>
using namespace std;

bool isValidPalindrome(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        while (l < r && !isalnum((unsigned char)s[l])) l++;
        while (l < r && !isalnum((unsigned char)s[r])) r--;
        if (tolower((unsigned char)s[l++]) != tolower((unsigned char)s[r--]))
            return false;
    }
    return true;
}

int main() {
    cout << boolalpha << isValidPalindrome("A man, a plan, a canal: Panama") << endl;
    cout << boolalpha << isValidPalindrome("race a car") << endl;
    return 0;
}`,
          java: `public class Main {
    static boolean isValidPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l++)) !=
                Character.toLowerCase(s.charAt(r--)))
                return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isValidPalindrome("A man, a plan, a canal: Panama"));
        System.out.println(isValidPalindrome("race a car"));
    }
}`,
          python: `def is_valid_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum():
            l += 1
        while l < r and not s[r].isalnum():
            r -= 1
        if s[l].lower() != s[r].lower():
            return False
        l += 1
        r -= 1
    return True


if __name__ == "__main__":
    print(is_valid_palindrome("A man, a plan, a canal: Panama"))
    print(is_valid_palindrome("race a car"))`,
        },
      },
      {
        id: 'str-17',
        title: 'Count vowels and consonants in a string.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Iterate over each character, ignore non-alphabetic symbols, convert letters to lowercase, and increment the vowel counter if it is in {a, e, i, o, u} or the consonant counter otherwise.',
        sampleInput: 's = "Hello World!"',
        sampleOutput: 'Vowels: 3, Consonants: 7',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <cctype>
#include <iostream>
#include <string>
#include <utility>
using namespace std;

pair<int, int> countVowelsConsonants(const string& s) {
    int vowels = 0, consonants = 0;
    for (unsigned char ch : s) {
        if (isalpha(ch)) {
            char c = tolower(ch);
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u')
                vowels++;
            else
                consonants++;
        }
    }
    return {vowels, consonants};
}

int main() {
    pair<int, int> res = countVowelsConsonants("Hello World!");
    cout << "Vowels: " << res.first << ", Consonants: " << res.second << endl;
    return 0;
}`,
          java: `public class Main {
    static int[] countVowelsConsonants(String s) {
        int vowels = 0, consonants = 0;
        for (char ch : s.toCharArray()) {
            if (Character.isLetter(ch)) {
                char c = Character.toLowerCase(ch);
                if ("aeiou".indexOf(c) >= 0) vowels++;
                else consonants++;
            }
        }
        return new int[]{vowels, consonants};
    }

    public static void main(String[] args) {
        int[] res = countVowelsConsonants("Hello World!");
        System.out.println("Vowels: " + res[0] + ", Consonants: " + res[1]);
    }
}`,
          python: `def count_vowels_consonants(s):
    vowels = consonants = 0
    for ch in s:
        if ch.isalpha():
            if ch.lower() in 'aeiou':
                vowels += 1
            else:
                consonants += 1
    return vowels, consonants


if __name__ == "__main__":
    vowels, consonants = count_vowels_consonants("Hello World!")
    print(f"Vowels: {vowels}, Consonants: {consonants}")`,
        },
      },
      {
        id: 'str-18',
        title: 'Find the most frequent character in a string.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Count every character\'s occurrences in a hash map while tracking the character with the highest count seen so far.',
        sampleInput: 's = "mississippi"',
        sampleOutput: "'s' (tied with 'i', count 4)",
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k) (unique characters)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

char mostFrequentChar(const string& s) {
    unordered_map<char, int> freq;
    char best = '\\0';
    int maxCnt = 0;
    for (char c : s) {
        if (++freq[c] > maxCnt) {
            maxCnt = freq[c];
            best = c;
        }
    }
    return best;
}

int main() {
    string s = "mississippi";
    cout << "Most frequent: " << mostFrequentChar(s) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static char mostFrequentChar(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        char best = '\\0';
        int maxCnt = 0;
        for (char c : s.toCharArray()) {
            int cnt = freq.merge(c, 1, Integer::sum);
            if (cnt > maxCnt) {
                maxCnt = cnt;
                best = c;
            }
        }
        return best;
    }

    public static void main(String[] args) {
        String s = "mississippi";
        System.out.println("Most frequent: " + mostFrequentChar(s));
    }
}`,
          python: `def most_frequent_char(s):
    freq = {}
    best = ''
    max_cnt = 0
    for c in s:
        freq[c] = freq.get(c, 0) + 1
        if freq[c] > max_cnt:
            max_cnt = freq[c]
            best = c
    return best


if __name__ == "__main__":
    s = "mississippi"
    print("Most frequent:", most_frequent_char(s))`,
        },
      },
      {
        id: 'str-19',
        title: 'Implement strstr() / indexOf().',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Slide the needle across every valid starting index i in [0, n - m] of haystack and check character by character. Return i on the first full match, or -1 if absent.',
        sampleInput: '("sadbutsad", "sad"), ("leetcode", "leeto")',
        sampleOutput: '0, -1',
        timeComplexity: 'O(n · m)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

int strStr(const string& haystack, const string& needle) {
    int n = haystack.size(), m = needle.size();
    if (m == 0) return 0;
    for (int i = 0; i <= n - m; i++) {
        int j = 0;
        while (j < m && haystack[i + j] == needle[j]) j++;
        if (j == m) return i;
    }
    return -1;
}

int main() {
    cout << strStr("sadbutsad", "sad") << endl;
    cout << strStr("leetcode", "leeto") << endl;
    return 0;
}`,
          java: `public class Main {
    static int strStr(String haystack, String needle) {
        int n = haystack.length(), m = needle.length();
        if (m == 0) return 0;
        for (int i = 0; i <= n - m; i++) {
            int j = 0;
            while (j < m && haystack.charAt(i + j) == needle.charAt(j)) j++;
            if (j == m) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(strStr("sadbutsad", "sad"));
        System.out.println(strStr("leetcode", "leeto"));
    }
}`,
          python: `def str_str(haystack, needle):
    n, m = len(haystack), len(needle)
    if m == 0:
        return 0
    for i in range(n - m + 1):
        if haystack[i:i + m] == needle:
            return i
    return -1


if __name__ == "__main__":
    print(str_str("sadbutsad", "sad"))
    print(str_str("leetcode", "leeto"))`,
        },
      },
      {
        id: 'str-20',
        title: 'Check if two strings are one edit distance apart.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Ensure len(s) <= len(t); if lengths differ by more than 1, return false. At the first mismatching index i, either the remaining suffixes must match after replacing (equal lengths) or after inserting into s (lengths differ by 1).',
        sampleInput: '("ab", "acb"), ("cab", "ad")',
        sampleOutput: 'true, false',
        timeComplexity: 'O(min(n, m))',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

bool isOneEditDistance(const string& s, const string& t) {
    int n = s.size(), m = t.size();
    if (n > m) return isOneEditDistance(t, s);
    if (m - n > 1) return false;
    for (int i = 0; i < n; i++) {
        if (s[i] != t[i]) {
            if (n == m) return s.substr(i + 1) == t.substr(i + 1);
            return s.substr(i) == t.substr(i + 1);
        }
    }
    return m - n == 1;
}

int main() {
    cout << boolalpha << isOneEditDistance("ab", "acb") << endl;
    cout << boolalpha << isOneEditDistance("cab", "ad") << endl;
    return 0;
}`,
          java: `public class Main {
    static boolean isOneEditDistance(String s, String t) {
        int n = s.length(), m = t.length();
        if (n > m) return isOneEditDistance(t, s);
        if (m - n > 1) return false;
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) != t.charAt(i)) {
                if (n == m) return s.substring(i + 1).equals(t.substring(i + 1));
                return s.substring(i).equals(t.substring(i + 1));
            }
        }
        return m - n == 1;
    }

    public static void main(String[] args) {
        System.out.println(isOneEditDistance("ab", "acb"));
        System.out.println(isOneEditDistance("cab", "ad"));
    }
}`,
          python: `def is_one_edit_distance(s, t):
    n, m = len(s), len(t)
    if n > m:
        return is_one_edit_distance(t, s)
    if m - n > 1:
        return False
    for i in range(n):
        if s[i] != t[i]:
            if n == m:
                return s[i + 1:] == t[i + 1:]
            return s[i:] == t[i + 1:]
    return m - n == 1


if __name__ == "__main__":
    print(is_one_edit_distance("ab", "acb"))
    print(is_one_edit_distance("cab", "ad"))`,
        },
      },
    ],
  },
];
