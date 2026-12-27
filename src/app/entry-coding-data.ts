export interface EntryCodingProblem {
  id: string;
  title: string;
  category: 'Strings' | 'Arrays' | 'Numbers & Logic' | 'Sorting & Searching';
  difficulty: 'Easy' | 'Medium';
  prompt: string;
  sampleInput: string;
  sampleOutput: string;
  complexity: string;
  approach: string;
  steps: string[];
  interviewTip: string;
  companies: string[];
  code: {
    cpp: string;
    java: string;
    python: string;
  };
}

export const ENTRY_CODING_PROBLEMS: EntryCodingProblem[] = [
  {
    id: 'entry-reverse-string',
    title: 'Reverse a String',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Given a string s, reverse its characters without using built-in reverse shortcuts.',
    sampleInput: 'hello',
    sampleOutput: 'olleh',
    complexity: 'O(n) time · O(1) extra space (in-place)',
    approach: 'Use two pointers starting at both ends of the string and swap characters while moving inward.',
    steps: [
      'Initialize left = 0 and right = length - 1.',
      'Swap the characters at indices left and right.',
      'Increment left and decrement right until left >= right.',
      'Return or print the updated string.',
    ],
    interviewTip: 'Mention that strings are immutable in Java and Python, so convert to char array or list first.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm'],
    code: {
      cpp: `#include <iostream>
#include <string>
using namespace std;

string reverseString(string s) {
    int left = 0, right = (int)s.size() - 1;
    while (left < right) {
        swap(s[left], s[right]);
        left++;
        right--;
    }
    return s;
}

int main() {
    string s = "hello";
    cout << reverseString(s) << endl;
    return 0;
}`,
      java: `public class ReverseString {
    public static String reverse(String s) {
        char[] chars = s.toCharArray();
        int left = 0, right = chars.length - 1;
        while (left < right) {
            char temp = chars[left];
            chars[left] = chars[right];
            chars[right] = temp;
            left++;
            right--;
        }
        return new String(chars);
    }

    public static void main(String[] args) {
        System.out.println(reverse("hello"));
    }
}`,
      python: `def reverse_string(s: str) -> str:
    chars = list(s)
    left, right = 0, len(chars) - 1
    while left < right:
        chars[left], chars[right] = chars[right], chars[left]
        left += 1
        right -= 1
    return "".join(chars)

print(reverse_string("hello"))`,
    },
  },
  {
    id: 'entry-palindrome-string',
    title: 'Check String Palindrome',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Determine whether a given string reads the same forward and backward (case-insensitive, alphanumeric check optional).',
    sampleInput: 'madam',
    sampleOutput: 'Palindrome',
    complexity: 'O(n) time · O(1) space',
    approach: 'Compare matching characters from the start and end using two pointers; return false on the first mismatch.',
    steps: [
      'Set left = 0 and right = length - 1.',
      'Skip non-alphanumeric characters if handling phrases.',
      'Compare lowercase versions of s[left] and s[right].',
      'If all pairs match until left >= right, it is a palindrome.',
    ],
    interviewTip: 'Always ask the interviewer whether spaces, punctuation, and letter casing should be ignored.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'ltimindtree'],
    code: {
      cpp: `#include <cctype>
#include <iostream>
#include <string>
using namespace std;

bool isPalindrome(const string& s) {
    int left = 0, right = (int)s.size() - 1;
    while (left < right) {
        if (tolower(s[left]) != tolower(s[right])) return false;
        left++;
        right--;
    }
    return true;
}

int main() {
    cout << (isPalindrome("Madam") ? "Palindrome" : "Not Palindrome") << endl;
    return 0;
}`,
      java: `public class PalindromeCheck {
    public static boolean isPalindrome(String s) {
        int left = 0, right = s.length() - 1;
        while (left < right) {
            if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("Madam") ? "Palindrome" : "Not Palindrome");
    }
}`,
      python: `def is_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True

print("Palindrome" if is_palindrome("Madam") else "Not Palindrome")`,
    },
  },
  {
    id: 'entry-palindrome-number',
    title: 'Check Number Palindrome',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Check if a given integer is a palindrome without converting it to a string.',
    sampleInput: '12321',
    sampleOutput: 'Palindrome',
    complexity: 'O(log10 n) time · O(1) space',
    approach: 'Extract digits from the end using modulo 10 to build the reversed number, then compare with the original.',
    steps: [
      'Negative numbers are not palindromes.',
      'Save the original value in a temporary variable.',
      'Loop while n > 0: reversed = reversed * 10 + (n % 10); n = n / 10.',
      'Compare reversed with the saved original value.',
    ],
    interviewTip: 'Watch out for integer overflow when reversing large 32-bit integers — use long long / long.',
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm'],
    code: {
      cpp: `#include <iostream>
using namespace std;

bool isPalindromeNumber(int n) {
    if (n < 0) return false;
    int original = n;
    long long reversed = 0;
    while (n > 0) {
        reversed = reversed * 10 + (n % 10);
        n /= 10;
    }
    return original == reversed;
}

int main() {
    cout << (isPalindromeNumber(12321) ? "Palindrome" : "Not Palindrome") << endl;
    return 0;
}`,
      java: `public class NumberPalindrome {
    public static boolean isPalindrome(int n) {
        if (n < 0) return false;
        int original = n;
        long reversed = 0;
        while (n > 0) {
            reversed = reversed * 10 + (n % 10);
            n /= 10;
        }
        return original == reversed;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome(12321) ? "Palindrome" : "Not Palindrome");
    }
}`,
      python: `def is_palindrome_number(n: int) -> bool:
    if n < 0:
        return False
    original = n
    reversed_num = 0
    while n > 0:
        reversed_num = reversed_num * 10 + (n % 10)
        n //= 10
    return original == reversed_num

print("Palindrome" if is_palindrome_number(12321) else "Not Palindrome")`,
    },
  },
  {
    id: 'entry-factorial',
    title: 'Factorial of a Number',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Calculate the factorial (n!) of a non-negative integer n using both iteration and recursion concepts.',
    sampleInput: '5',
    sampleOutput: '120',
    complexity: 'O(n) time · O(1) space (iterative) / O(n) stack (recursive)',
    approach: 'Multiply all positive integers from 1 to n, with 0! = 1 and 1! = 1 as base cases.',
    steps: [
      'Handle base case: if n == 0 or n == 1, return 1.',
      'For iterative approach, initialize result = 1.',
      'Loop i from 2 to n and multiply result by i.',
      'Return result (use 64-bit integer because 21! overflows 64-bit signed int).',
    ],
    interviewTip: 'Compare iterative vs recursive space complexity: iterative avoids call-stack overhead and stack overflow.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm'],
    code: {
      cpp: `#include <iostream>
using namespace std;

long long factorialIterative(int n) {
    long long result = 1;
    for (int i = 2; i <= n; i++) result *= i;
    return result;
}

long long factorialRecursive(int n) {
    if (n <= 1) return 1;
    return n * factorialRecursive(n - 1);
}

int main() {
    cout << "Iterative: " << factorialIterative(5) << endl;
    cout << "Recursive: " << factorialRecursive(5) << endl;
    return 0;
}`,
      java: `public class FactorialDemo {
    public static long factorialIterative(int n) {
        long result = 1;
        for (int i = 2; i <= n; i++) result *= i;
        return result;
    }

    public static long factorialRecursive(int n) {
        if (n <= 1) return 1;
        return n * factorialRecursive(n - 1);
    }

    public static void main(String[] args) {
        System.out.println("Iterative: " + factorialIterative(5));
        System.out.println("Recursive: " + factorialRecursive(5));
    }
}`,
      python: `def factorial_iterative(n: int) -> int:
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

def factorial_recursive(n: int) -> int:
    if n <= 1:
        return 1
    return n * factorial_recursive(n - 1)

print("Iterative:", factorial_iterative(5))
print("Recursive:", factorial_recursive(5))`,
    },
  },
  {
    id: 'entry-fibonacci',
    title: 'Fibonacci Sequence',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Print the first n terms of the Fibonacci sequence where each term is the sum of the previous two terms.',
    sampleInput: '7',
    sampleOutput: '0 1 1 2 3 5 8',
    complexity: 'O(n) time · O(1) space',
    approach: 'Track only the last two numbers (a = 0, b = 1) and advance them in a loop.',
    steps: [
      'Initialize a = 0 and b = 1.',
      'Loop n times: print a.',
      'Compute next = a + b, then shift a = b and b = next.',
      'Avoid naive recursion in interviews because it takes O(2^n) time without memoization.',
    ],
    interviewTip: 'Bonus points: explain why naive recursive Fibonacci is O(2^n) and how DP brings it down to O(n).',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'deloitte'],
    code: {
      cpp: `#include <iostream>
using namespace std;

void printFibonacci(int n) {
    long long a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        cout << a << (i + 1 < n ? " " : "\\n");
        long long next = a + b;
        a = b;
        b = next;
    }
}

int main() {
    printFibonacci(7);
    return 0;
}`,
      java: `public class FibonacciSequence {
    public static void printFibonacci(int n) {
        long a = 0, b = 1;
        for (int i = 0; i < n; i++) {
            System.out.print(a + (i + 1 < n ? " " : "\\n"));
            long next = a + b;
            a = b;
            b = next;
        }
    }

    public static void main(String[] args) {
        printFibonacci(7);
    }
}`,
      python: `def print_fibonacci(n: int) -> None:
    a, b = 0, 1
    terms = []
    for _ in range(n):
        terms.append(str(a))
        a, b = b, a + b
    print(" ".join(terms))

print_fibonacci(7)`,
    },
  },
  {
    id: 'entry-prime-check',
    title: 'Prime Number Check',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Determine whether a given integer n is prime (greater than 1 with no divisors other than 1 and itself).',
    sampleInput: '29',
    sampleOutput: 'Prime',
    complexity: 'O(√n) time · O(1) space',
    approach: 'Test divisibility only up to √n because any larger factor must pair with a smaller factor <= √n.',
    steps: [
      'Return false if n <= 1.',
      'Return true if n == 2 or n == 3.',
      'Return false if n is divisible by 2 or 3.',
      'Check i from 5 while i * i <= n (step 6): test i and i + 2.',
    ],
    interviewTip: 'Mention the Sieve of Eratosthenes if asked to print all prime numbers up to N.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm'],
    code: {
      cpp: `#include <iostream>
using namespace std;

bool isPrime(int n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (int i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}

int main() {
    cout << (isPrime(29) ? "Prime" : "Not Prime") << endl;
    return 0;
}`,
      java: `public class PrimeCheck {
    public static boolean isPrime(int n) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;
        for (int i = 5; i * i <= n; i += 6) {
            if (n % i == 0 || n % (i + 2) == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPrime(29) ? "Prime" : "Not Prime");
    }
}`,
      python: `def is_prime(n: int) -> bool:
    if n <= 1:
        return False
    if n <= 3:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True

print("Prime" if is_prime(29) else "Not Prime")`,
    },
  },
  {
    id: 'entry-armstrong',
    title: 'Armstrong Number',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Check if a number equals the sum of its digits each raised to the power of the total number of digits (e.g., 153 = 1³ + 5³ + 3³).',
    sampleInput: '153',
    sampleOutput: 'Armstrong',
    complexity: 'O(d) time · O(1) space (d = number of digits)',
    approach: 'Count digits first, then sum pow(digit, digits) for each digit and compare with the original number.',
    steps: [
      'Return false for negative numbers.',
      'Count how many digits n has.',
      'Iterate over each digit (n % 10), raise it to the power of digitCount, and accumulate sum.',
      'Check if sum equals original n.',
    ],
    interviewTip: 'Use integer multiplication instead of floating-point pow() to avoid precision issues like pow(5,3)=124.999.',
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'techm', 'hcl'],
    code: {
      cpp: `#include <iostream>
using namespace std;

int intPow(int base, int exp) {
    int res = 1;
    while (exp--) res *= base;
    return res;
}

bool isArmstrong(int n) {
    if (n < 0) return false;
    int temp = n, digits = 0;
    do { digits++; temp /= 10; } while (temp > 0);
    temp = n;
    int sum = 0;
    while (temp > 0) {
        sum += intPow(temp % 10, digits);
        temp /= 10;
    }
    return sum == n;
}

int main() {
    cout << (isArmstrong(153) ? "Armstrong" : "Not Armstrong") << endl;
    return 0;
}`,
      java: `public class ArmstrongNumber {
    public static int intPow(int base, int exp) {
        int res = 1;
        while (exp-- > 0) res *= base;
        return res;
    }

    public static boolean isArmstrong(int n) {
        if (n < 0) return false;
        int temp = n, digits = 0;
        do { digits++; temp /= 10; } while (temp > 0);
        temp = n;
        int sum = 0;
        while (temp > 0) {
            sum += intPow(temp % 10, digits);
            temp /= 10;
        }
        return sum == n;
    }

    public static void main(String[] args) {
        System.out.println(isArmstrong(153) ? "Armstrong" : "Not Armstrong");
    }
}`,
      python: `def is_armstrong(n: int) -> bool:
    if n < 0:
        return False
    digits = [int(d) for d in str(n)]
    power = len(digits)
    return sum(d ** power for d in digits) == n

print("Armstrong" if is_armstrong(153) else "Not Armstrong")`,
    },
  },
  {
    id: 'entry-swap-numbers',
    title: 'Swap Two Numbers Without Temp Variable',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Swap the values of two integers a and b without using a third temporary variable.',
    sampleInput: 'a = 5, b = 10',
    sampleOutput: 'a = 10, b = 5',
    complexity: 'O(1) time · O(1) space',
    approach: 'Use bitwise XOR (avoids overflow) or arithmetic addition/subtraction.',
    steps: [
      'XOR method: a = a ^ b; b = a ^ b; a = a ^ b.',
      'Arithmetic method: a = a + b; b = a - b; a = a - b.',
      'XOR is safer because addition can overflow for large integer values.',
      'In Python, tuple unpacking (a, b = b, a) is the idiomatic swap.',
    ],
    interviewTip: 'Warning: With XOR swap on pointers/references, ensure a and b do not refer to the same memory address (it would zero it out).',
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'capgemini'],
    code: {
      cpp: `#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 10;
    a = a ^ b;
    b = a ^ b;
    a = a ^ b;
    cout << "a = " << a << ", b = " << b << endl;
    return 0;
}`,
      java: `public class SwapNumbers {
    public static void main(String[] args) {
        int a = 5, b = 10;
        a = a ^ b;
        b = a ^ b;
        a = a ^ b;
        System.out.println("a = " + a + ", b = " + b);
    }
}`,
      python: `a, b = 5, 10
a = a ^ b
b = a ^ b
a = a ^ b
print(f"a = {a}, b = {b}")`,
    },
  },
  {
    id: 'entry-second-largest',
    title: 'Second Largest Element in Array',
    category: 'Arrays',
    difficulty: 'Easy',
    prompt: 'Find the second largest distinct element in an array in a single pass without sorting.',
    sampleInput: '[12, 35, 1, 10, 34, 1]',
    sampleOutput: '34',
    complexity: 'O(n) time · O(1) space',
    approach: 'Maintain two variables: largest and secondLargest initialized to minimum possible value.',
    steps: [
      'Initialize first = MIN and second = MIN.',
      'For each number x: if x > first, set second = first and first = x.',
      'Else if x > second and x != first, set second = x.',
      'If second stays MIN, report that no distinct second largest exists.',
    ],
    interviewTip: 'Always handle duplicates like [10, 10, 10] and arrays with fewer than 2 elements!',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'ltimindtree', 'deloitte'],
    code: {
      cpp: `#include <climits>
#include <iostream>
#include <vector>
using namespace std;

int secondLargest(const vector<int>& arr) {
    int first = INT_MIN, second = INT_MIN;
    for (int x : arr) {
        if (x > first) {
            second = first;
            first = x;
        } else if (x > second && x != first) {
            second = x;
        }
    }
    return second;
}

int main() {
    vector<int> arr = {12, 35, 1, 10, 34, 1};
    cout << secondLargest(arr) << endl;
    return 0;
}`,
      java: `public class SecondLargest {
    public static int findSecondLargest(int[] arr) {
        int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
        for (int x : arr) {
            if (x > first) {
                second = first;
                first = x;
            } else if (x > second && x != first) {
                second = x;
            }
        }
        return second;
    }

    public static void main(String[] args) {
        int[] arr = {12, 35, 1, 10, 34, 1};
        System.out.println(findSecondLargest(arr));
    }
}`,
      python: `def second_largest(arr: list[int]) -> int | None:
    first = second = float("-inf")
    for x in arr:
        if x > first:
            second = first
            first = x
        elif x > second and x != first:
            second = x
    return None if second == float("-inf") else int(second)

print(second_largest([12, 35, 1, 10, 34, 1]))`,
    },
  },
  {
    id: 'entry-count-vowels',
    title: 'Count Vowels, Consonants, Digits & Spaces',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Scan a sentence and count how many vowels, consonants, digits, and whitespace characters it contains.',
    sampleInput: 'TCS NQT 2026',
    sampleOutput: 'Vowels: 0, Consonants: 6, Digits: 4, Spaces: 2',
    complexity: 'O(n) time · O(1) space',
    approach: 'Normalize each letter to lowercase and classify it with character range checks.',
    steps: [
      'Initialize four counters to 0.',
      'Loop through each character in the string.',
      'Check if it is a vowel (a, e, i, o, u), else letter (consonant), digit (0-9), or space.',
      'Print all counts clearly.',
    ],
    interviewTip: 'Frequently appears in TCS NQT Foundation coding rounds — read the whole line using getline / nextLine / input().',
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm'],
    code: {
      cpp: `#include <cctype>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "TCS NQT 2026";
    int vowels = 0, consonants = 0, digits = 0, spaces = 0;
    for (unsigned char ch : s) {
        char c = tolower(ch);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') vowels++;
        else if (c >= 'a' && c <= 'z') consonants++;
        else if (isdigit(ch)) digits++;
        else if (isspace(ch)) spaces++;
    }
    cout << "Vowels: " << vowels << ", Consonants: " << consonants
         << ", Digits: " << digits << ", Spaces: " << spaces << endl;
    return 0;
}`,
      java: `public class CountCharacters {
    public static void main(String[] args) {
        String s = "TCS NQT 2026";
        int vowels = 0, consonants = 0, digits = 0, spaces = 0;
        for (char ch : s.toCharArray()) {
            char c = Character.toLowerCase(ch);
            if ("aeiou".indexOf(c) >= 0) vowels++;
            else if (c >= 'a' && c <= 'z') consonants++;
            else if (Character.isDigit(ch)) digits++;
            else if (Character.isWhitespace(ch)) spaces++;
        }
        System.out.println("Vowels: " + vowels + ", Consonants: " + consonants
            + ", Digits: " + digits + ", Spaces: " + spaces);
    }
}`,
      python: `s = "TCS NQT 2026"
vowels = consonants = digits = spaces = 0
for ch in s:
    c = ch.lower()
    if c in "aeiou":
        vowels += 1
    elif "a" <= c <= "z":
        consonants += 1
    elif ch.isdigit():
        digits += 1
    elif ch.isspace():
        spaces += 1
print(f"Vowels: {vowels}, Consonants: {consonants}, Digits: {digits}, Spaces: {spaces}")`,
    },
  },
  {
    id: 'entry-anagram-check',
    title: 'Check Anagram Strings',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Return true if two strings contain the exact same characters with identical frequencies.',
    sampleInput: '"listen", "silent"',
    sampleOutput: 'Anagram',
    complexity: 'O(n) time · O(1) space (fixed alphabet)',
    approach: 'Increment frequency counts for the first string and decrement for the second; all counts must end at 0.',
    steps: [
      'If lengths differ, immediately return false.',
      'Create an integer array of size 26 (or a hash map for Unicode).',
      'For each index i, increment freq[s[i]] and decrement freq[t[i]].',
      'Verify every count in freq equals 0.',
    ],
    interviewTip: 'Compare O(n log n) sorting vs O(n) frequency array — interviewers love hearing the trade-off.',
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'capgemini', 'deloitte', 'ltimindtree'],
    code: {
      cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

bool isAnagram(const string& a, const string& b) {
    if (a.size() != b.size()) return false;
    vector<int> freq(26, 0);
    for (size_t i = 0; i < a.size(); i++) {
        freq[a[i] - 'a']++;
        freq[b[i] - 'a']--;
    }
    for (int count : freq) if (count != 0) return false;
    return true;
}

int main() {
    cout << (isAnagram("listen", "silent") ? "Anagram" : "Not Anagram") << endl;
    return 0;
}`,
      java: `public class AnagramCheck {
    public static boolean isAnagram(String a, String b) {
        if (a.length() != b.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < a.length(); i++) {
            freq[a.charAt(i) - 'a']++;
            freq[b.charAt(i) - 'a']--;
        }
        for (int count : freq) if (count != 0) return false;
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isAnagram("listen", "silent") ? "Anagram" : "Not Anagram");
    }
}`,
      python: `def is_anagram(a: str, b: str) -> bool:
    if len(a) != len(b):
        return False
    freq = [0] * 26
    for x, y in zip(a, b):
        freq[ord(x) - ord("a")] += 1
        freq[ord(y) - ord("a")] -= 1
    return all(c == 0 for c in freq)

print("Anagram" if is_anagram("listen", "silent") else "Not Anagram")`,
    },
  },
  {
    id: 'entry-remove-duplicates',
    title: 'Remove Duplicates from Array',
    category: 'Arrays',
    difficulty: 'Easy',
    prompt: 'Remove duplicate values from an array while preserving the original order of first appearance.',
    sampleInput: '[1, 2, 2, 3, 4, 3, 5]',
    sampleOutput: '[1, 2, 3, 4, 5]',
    complexity: 'O(n) time · O(n) space',
    approach: 'Use a hash set to track seen elements and append only unseen values to the result.',
    steps: [
      'Initialize an empty set `seen` and an output list.',
      'Scan each element x in the input array.',
      'If x is not in `seen`, insert it into `seen` and append x to output.',
      'Note: if the array is already sorted, two pointers solve it in O(1) extra space.',
    ],
    interviewTip: 'Ask whether the array is sorted and whether element order must be preserved.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'hcl', 'deloitte'],
    code: {
      cpp: `#include <iostream>
#include <unordered_set>
#include <vector>
using namespace std;

vector<int> removeDuplicates(const vector<int>& arr) {
    unordered_set<int> seen;
    vector<int> result;
    for (int x : arr) {
        if (seen.insert(x).second) result.push_back(x);
    }
    return result;
}

int main() {
    vector<int> res = removeDuplicates({1, 2, 2, 3, 4, 3, 5});
    for (int x : res) cout << x << " ";
    cout << endl;
    return 0;
}`,
      java: `import java.util.*;

public class RemoveDuplicates {
    public static List<Integer> removeDuplicates(int[] arr) {
        Set<Integer> seen = new LinkedHashSet<>();
        for (int x : arr) seen.add(x);
        return new ArrayList<>(seen);
    }

    public static void main(String[] args) {
        System.out.println(removeDuplicates(new int[]{1, 2, 2, 3, 4, 3, 5}));
    }
}`,
      python: `def remove_duplicates(arr: list[int]) -> list[int]:
    seen = set()
    result = []
    for x in arr:
        if x not in seen:
            seen.add(x)
            result.append(x)
    return result

print(remove_duplicates([1, 2, 2, 3, 4, 3, 5]))`,
    },
  },
  {
    id: 'entry-sum-digits-reverse',
    title: 'Reverse a Number & Sum of Digits',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Given a positive integer, compute both its reversed integer and the sum of its digits.',
    sampleInput: '1234',
    sampleOutput: 'Reversed: 4321, Sum: 10',
    complexity: 'O(log10 n) time · O(1) space',
    approach: 'Repeatedly peel off the last digit using `n % 10` and divide `n` by 10.',
    steps: [
      'Initialize reversed = 0 and digitSum = 0.',
      'While n > 0: digit = n % 10.',
      'Update reversed = reversed * 10 + digit and digitSum += digit.',
      'Divide n = n / 10 and repeat until n becomes 0.',
    ],
    interviewTip: 'Handle trailing zeroes carefully: reversing 1200 yields 21 as an integer.',
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'techm', 'hcl'],
    code: {
      cpp: `#include <iostream>
using namespace std;

int main() {
    int n = 1234;
    int rev = 0, sum = 0;
    while (n > 0) {
        int d = n % 10;
        rev = rev * 10 + d;
        sum += d;
        n /= 10;
    }
    cout << "Reversed: " << rev << ", Sum: " << sum << endl;
    return 0;
}`,
      java: `public class ReverseAndSum {
    public static void main(String[] args) {
        int n = 1234, rev = 0, sum = 0;
        while (n > 0) {
            int d = n % 10;
            rev = rev * 10 + d;
            sum += d;
            n /= 10;
        }
        System.out.println("Reversed: " + rev + ", Sum: " + sum);
    }
}`,
      python: `n = 1234
rev = 0
total = 0
while n > 0:
    d = n % 10
    rev = rev * 10 + d
    total += d
    n //= 10
print(f"Reversed: {rev}, Sum: {total}")`,
    },
  },
  {
    id: 'entry-gcd-lcm',
    title: 'GCD (HCF) & LCM of Two Numbers',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Calculate the Greatest Common Divisor (GCD) and Least Common Multiple (LCM) of two positive integers.',
    sampleInput: 'a = 12, b = 18',
    sampleOutput: 'GCD: 6, LCM: 36',
    complexity: 'O(log(min(a, b))) time · O(1) space',
    approach: 'Use Euclid’s algorithm for GCD, then compute LCM = (a / GCD) * b to prevent overflow.',
    steps: [
      'While b != 0, replace (a, b) with (b, a % b).',
      'When b becomes 0, a is the GCD.',
      'Compute LCM by dividing first: (origA / gcd) * origB.',
    ],
    interviewTip: 'Divide before multiplying in LCM so large inputs do not overflow 32-bit integers.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'capgemini'],
    code: {
      cpp: `#include <iostream>
using namespace std;

int gcd(int a, int b) {
    while (b != 0) {
        int temp = a % b;
        a = b;
        b = temp;
    }
    return a;
}

int main() {
    int a = 12, b = 18;
    int g = gcd(a, b);
    long long l = (long long)(a / g) * b;
    cout << "GCD: " << g << ", LCM: " << l << endl;
    return 0;
}`,
      java: `public class GcdLcm {
    public static int gcd(int a, int b) {
        while (b != 0) {
            int temp = a % b;
            a = b;
            b = temp;
        }
        return a;
    }

    public static void main(String[] args) {
        int a = 12, b = 18;
        int g = gcd(a, b);
        long l = (long) (a / g) * b;
        System.out.println("GCD: " + g + ", LCM: " + l);
    }
}`,
      python: `def gcd(a: int, b: int) -> int:
    while b != 0:
        a, b = b, a % b
    return a

a, b = 12, 18
g = gcd(a, b)
l = (a // g) * b
print(f"GCD: {g}, LCM: {l}")`,
    },
  },
  {
    id: 'entry-leap-year',
    title: 'Leap Year Check',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Determine whether a given Gregorian calendar year is a leap year.',
    sampleInput: '2000, 1900, 2024',
    sampleOutput: '2000: Leap, 1900: Not Leap, 2024: Leap',
    complexity: 'O(1) time · O(1) space',
    approach: 'A year is a leap year if divisible by 400, OR divisible by 4 and NOT divisible by 100.',
    steps: [
      'If year % 400 == 0 → Leap year.',
      'Else if year % 100 == 0 → Not a leap year.',
      'Else if year % 4 == 0 → Leap year.',
      'Otherwise → Not a leap year.',
    ],
    interviewTip: '1900 is the classic trap test case — always test century years!',
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'cognizant'],
    code: {
      cpp: `#include <iostream>
using namespace std;

bool isLeapYear(int year) {
    return (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);
}

int main() {
    for (int y : {2000, 1900, 2024}) {
        cout << y << ": " << (isLeapYear(y) ? "Leap" : "Not Leap") << endl;
    }
    return 0;
}`,
      java: `public class LeapYear {
    public static boolean isLeapYear(int year) {
        return (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);
    }

    public static void main(String[] args) {
        for (int y : new int[]{2000, 1900, 2024}) {
            System.out.println(y + ": " + (isLeapYear(y) ? "Leap" : "Not Leap"));
        }
    }
}`,
      python: `def is_leap_year(year: int) -> bool:
    return (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0)

for y in (2000, 1900, 2024):
    print(f"{y}: {'Leap' if is_leap_year(y) else 'Not Leap'}")`,
    },
  },
  {
    id: 'entry-missing-number',
    title: 'Missing Number from 1 to N',
    category: 'Arrays',
    difficulty: 'Easy',
    prompt: 'An array contains N - 1 distinct numbers in the range 1 to N. Find the single missing number.',
    sampleInput: '[1, 2, 4, 5, 6]',
    sampleOutput: '3',
    complexity: 'O(n) time · O(1) space',
    approach: 'Compare the expected sum N*(N+1)/2 against the actual sum of the array (or XOR all indices and values).',
    steps: [
      'Let n = arr.length + 1.',
      'Compute expectedSum = n * (n + 1) / 2.',
      'Subtract every element of the array from expectedSum.',
      'The remaining value is the missing number.',
    ],
    interviewTip: 'Mention the XOR approach as an overflow-free alternative for very large N.',
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'capgemini', 'ltimindtree', 'deloitte'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int missingNumber(const vector<int>& arr) {
    int n = (int)arr.size() + 1;
    long long expected = 1LL * n * (n + 1) / 2;
    long long actual = 0;
    for (int x : arr) actual += x;
    return (int)(expected - actual);
}

int main() {
    cout << missingNumber({1, 2, 4, 5, 6}) << endl;
    return 0;
}`,
      java: `public class MissingNumber {
    public static int findMissing(int[] arr) {
        int n = arr.length + 1;
        long expected = (long) n * (n + 1) / 2;
        long actual = 0;
        for (int x : arr) actual += x;
        return (int) (expected - actual);
    }

    public static void main(String[] args) {
        System.out.println(findMissing(new int[]{1, 2, 4, 5, 6}));
    }
}`,
      python: `def missing_number(arr: list[int]) -> int:
    n = len(arr) + 1
    expected = n * (n + 1) // 2
    return expected - sum(arr)

print(missing_number([1, 2, 4, 5, 6]))`,
    },
  },
  {
    id: 'entry-char-frequency',
    title: 'Frequency of Each Character in String',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Count and display how many times each character appears in a given string.',
    sampleInput: 'programming',
    sampleOutput: 'p:1 r:2 o:1 g:2 a:1 m:2 i:1 n:1',
    complexity: 'O(n) time · O(k) space (k = unique characters)',
    approach: 'Use an ordered map / dictionary (or 256-slot array for ASCII) to tally occurrences.',
    steps: [
      'Initialize a frequency map.',
      'For each character in the string, increment map[ch].',
      'Iterate over unique characters in order of appearance and print count.',
    ],
    interviewTip: 'This exact pattern solves "First Non-Repeating Character" and "Most Frequent Character" too.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl'],
    code: {
      cpp: `#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    string s = "programming";
    unordered_map<char, int> freq;
    for (char c : s) freq[c]++;
    for (char c : s) {
        if (freq[c] > 0) {
            cout << c << ":" << freq[c] << " ";
            freq[c] = 0;
        }
    }
    cout << endl;
    return 0;
}`,
      java: `import java.util.*;

public class CharFrequency {
    public static void main(String[] args) {
        String s = "programming";
        Map<Character, Integer> freq = new LinkedHashMap<>();
        for (char c : s.toCharArray()) {
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }
        System.out.println(freq);
    }
}`,
      python: `s = "programming"
freq: dict[str, int] = {}
for ch in s:
    freq[ch] = freq.get(ch, 0) + 1
print(" ".join(f"{k}:{v}" for k, v in freq.items()))`,
    },
  },
  {
    id: 'entry-bubble-sort',
    title: 'Bubble Sort (Optimized)',
    category: 'Sorting & Searching',
    difficulty: 'Medium',
    prompt: 'Sort an array in ascending order using Bubble Sort with early termination if already sorted.',
    sampleInput: '[64, 25, 12, 22, 11]',
    sampleOutput: '[11, 12, 22, 25, 64]',
    complexity: 'O(n²) worst · O(n) best (already sorted) · O(1) space',
    approach: 'Repeatedly swap adjacent out-of-order elements so the largest value bubbles to the end each pass.',
    steps: [
      'Loop i from 0 to n - 2.',
      'Track a boolean swapped = false for the current pass.',
      'Loop j from 0 to n - i - 2; if arr[j] > arr[j + 1], swap and set swapped = true.',
      'If swapped is still false after a full pass, break early.',
    ],
    interviewTip: 'Explaining the early-exit flag shows you understand best-case O(n) vs worst-case O(n²).',
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'capgemini'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = (int)arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

int main() {
    vector<int> arr = {64, 25, 12, 22, 11};
    bubbleSort(arr);
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
      java: `import java.util.Arrays;

public class BubbleSort {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }

    public static void main(String[] args) {
        int[] arr = {64, 25, 12, 22, 11};
        sort(arr);
        System.out.println(Arrays.toString(arr));
    }
}`,
      python: `def bubble_sort(arr: list[int]) -> list[int]:
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr

print(bubble_sort([64, 25, 12, 22, 11]))`,
    },
  },
  {
    id: 'entry-reverse-words',
    title: 'Reverse Words in a Sentence',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Flip the order of words in a sentence while removing extra spaces.',
    sampleInput: '"I love coding"',
    sampleOutput: '"coding love I"',
    complexity: 'O(n) time · O(n) space',
    approach: 'Split the sentence into words, reverse the list of words, and join them with one space.',
    steps: [
      'Trim extra spaces from the start and end.',
      'Split the sentence on spaces into a list of words.',
      'Reverse the order of words.',
      'Join them back with a single space.',
    ],
    interviewTip: 'Ask if multiple spaces between words should become just one space.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'epam', 'zoho'],
    code: {
      cpp: `#include <algorithm>
#include <iostream>
#include <sstream>
#include <vector>
using namespace std;

string reverseWords(const string& s) {
    istringstream iss(s);
    vector<string> words;
    string w;
    while (iss >> w) words.push_back(w);
    reverse(words.begin(), words.end());
    string out;
    for (size_t i = 0; i < words.size(); i++) {
        if (i > 0) out += ' ';
        out += words[i];
    }
    return out;
}

int main() {
    cout << reverseWords("I love coding") << endl;
    return 0;
}`,
      java: `public class ReverseWords {
    public static String reverseWords(String s) {
        String[] words = s.trim().split("\\\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {
            sb.append(words[i]);
            if (i > 0) sb.append(' ');
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(reverseWords("I love coding"));
    }
}`,
      python: `def reverse_words(s: str) -> str:
    return " ".join(s.split()[::-1])

print(reverse_words("I love coding"))`,
    },
  },
  {
    id: 'entry-min-max-array',
    title: 'Find Largest & Smallest Element',
    category: 'Arrays',
    difficulty: 'Easy',
    prompt: 'Find both the smallest and largest numbers in an array in one pass.',
    sampleInput: '[7, 2, 9, 4, 1, 6]',
    sampleOutput: 'Min: 1, Max: 9',
    complexity: 'O(n) time · O(1) space',
    approach: 'Start both min and max with the first element, then update them as you check the rest.',
    steps: [
      'Check if the array is empty first.',
      'Set minVal = arr[0] and maxVal = arr[0].',
      'Loop from index 1 to the end.',
      'Update minVal if smaller, and maxVal if larger.',
    ],
    interviewTip: 'Never initialize minVal or maxVal to 0 — negative numbers will break it.',
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'capgemini', 'hexaware', 'mphasis'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {7, 2, 9, 4, 1, 6};
    int mn = arr[0], mx = arr[0];
    for (int x : arr) {
        if (x < mn) mn = x;
        if (x > mx) mx = x;
    }
    cout << "Min: " << mn << ", Max: " << mx << endl;
    return 0;
}`,
      java: `public class MinMaxArray {
    public static void main(String[] args) {
        int[] arr = {7, 2, 9, 4, 1, 6};
        int mn = arr[0], mx = arr[0];
        for (int x : arr) {
            if (x < mn) mn = x;
            if (x > mx) mx = x;
        }
        System.out.println("Min: " + mn + ", Max: " + mx);
    }
}`,
      python: `arr = [7, 2, 9, 4, 1, 6]
mn = mx = arr[0]
for x in arr:
    if x < mn:
        mn = x
    if x > mx:
        mx = x
print(f"Min: {mn}, Max: {mx}")`,
    },
  },
  {
    id: 'entry-sum-average-array',
    title: 'Sum & Average of Array',
    category: 'Arrays',
    difficulty: 'Easy',
    prompt: 'Calculate the total sum and average of all numbers in an array.',
    sampleInput: '[10, 20, 30, 40]',
    sampleOutput: 'Sum: 100, Average: 25.0',
    complexity: 'O(n) time · O(1) space',
    approach: 'Add each number to a running total, then divide by the array length.',
    steps: [
      'Start total = 0.',
      'Add every element in the array to total.',
      'Cast total to double/float before dividing by n so decimals are kept.',
    ],
    interviewTip: 'Watch out for integer division in C++ and Java (e.g., 5 / 2 gives 2, not 2.5).',
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'mphasis'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {10, 20, 30, 40};
    long long sum = 0;
    for (int x : arr) sum += x;
    double avg = (double)sum / arr.size();
    cout << "Sum: " << sum << ", Average: " << avg << endl;
    return 0;
}`,
      java: `public class SumAverage {
    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40};
        long sum = 0;
        for (int x : arr) sum += x;
        double avg = (double) sum / arr.length;
        System.out.println("Sum: " + sum + ", Average: " + avg);
    }
}`,
      python: `arr = [10, 20, 30, 40]
total = sum(arr)
avg = total / len(arr)
print(f"Sum: {total}, Average: {avg}")`,
    },
  },
  {
    id: 'entry-check-sorted',
    title: 'Check if Array is Sorted',
    category: 'Arrays',
    difficulty: 'Easy',
    prompt: 'Return true if an array is sorted in non-decreasing (ascending) order.',
    sampleInput: '[1, 2, 2, 5, 9]',
    sampleOutput: 'Sorted',
    complexity: 'O(n) time · O(1) space',
    approach: 'Compare each element with the one right before it. If any pair goes down, it is not sorted.',
    steps: [
      'Loop i from 1 to n - 1.',
      'If arr[i] < arr[i - 1], return false immediately.',
      'If the loop finishes without issues, return true.',
    ],
    interviewTip: 'Equal neighbors like [2, 2] still count as sorted in non-decreasing order.',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'epam'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

bool isSorted(const vector<int>& arr) {
    for (size_t i = 1; i < arr.size(); i++) {
        if (arr[i] < arr[i - 1]) return false;
    }
    return true;
}

int main() {
    cout << (isSorted({1, 2, 2, 5, 9}) ? "Sorted" : "Not Sorted") << endl;
    return 0;
}`,
      java: `public class CheckSorted {
    public static boolean isSorted(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] < arr[i - 1]) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isSorted(new int[]{1, 2, 2, 5, 9}) ? "Sorted" : "Not Sorted");
    }
}`,
      python: `def is_sorted(arr: list[int]) -> bool:
    return all(arr[i] >= arr[i - 1] for i in range(1, len(arr)))

print("Sorted" if is_sorted([1, 2, 2, 5, 9]) else "Not Sorted")`,
    },
  },
  {
    id: 'entry-move-zeroes',
    title: 'Move All Zeroes to End',
    category: 'Arrays',
    difficulty: 'Easy',
    prompt: 'Push every 0 to the end of the array while keeping the order of non-zero numbers unchanged.',
    sampleInput: '[0, 1, 0, 3, 12]',
    sampleOutput: '[1, 3, 12, 0, 0]',
    complexity: 'O(n) time · O(1) space',
    approach: 'Use a write pointer to copy non-zero values to the front, then fill the rest with zeroes.',
    steps: [
      'Set pos = 0.',
      'For each number x in arr: if x != 0, place arr[pos++] = x.',
      'Fill indices from pos to n - 1 with 0.',
    ],
    interviewTip: 'This runs in one pass with zero extra array — interviewers love this clean solution.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'capgemini', 'epam', 'zoho'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

void moveZeroes(vector<int>& arr) {
    int pos = 0;
    for (int x : arr) {
        if (x != 0) arr[pos++] = x;
    }
    while (pos < (int)arr.size()) arr[pos++] = 0;
}

int main() {
    vector<int> arr = {0, 1, 0, 3, 12};
    moveZeroes(arr);
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
      java: `import java.util.Arrays;

public class MoveZeroes {
    public static void moveZeroes(int[] arr) {
        int pos = 0;
        for (int x : arr) {
            if (x != 0) arr[pos++] = x;
        }
        while (pos < arr.length) arr[pos++] = 0;
    }

    public static void main(String[] args) {
        int[] arr = {0, 1, 0, 3, 12};
        moveZeroes(arr);
        System.out.println(Arrays.toString(arr));
    }
}`,
      python: `def move_zeroes(arr: list[int]) -> list[int]:
    pos = 0
    for x in arr:
        if x != 0:
            arr[pos] = x
            pos += 1
    while pos < len(arr):
        arr[pos] = 0
        pos += 1
    return arr

print(move_zeroes([0, 1, 0, 3, 12]))`,
    },
  },
  {
    id: 'entry-linear-binary-search',
    title: 'Linear & Binary Search Basics',
    category: 'Sorting & Searching',
    difficulty: 'Easy',
    prompt: 'Find the index of a target value inside an array (use Binary Search when sorted).',
    sampleInput: 'arr = [2, 5, 8, 12, 16, 23], target = 12',
    sampleOutput: 'Index: 3',
    complexity: 'Linear: O(n) · Binary: O(log n)',
    approach: 'Linear checks items one by one. Binary jumps to the middle and throws away half the array each step.',
    steps: [
      'For Binary Search, array MUST be sorted.',
      'Set low = 0, high = n - 1.',
      'Find mid = low + (high - low) / 2.',
      'If arr[mid] == target return mid; else move low or high inward.',
    ],
    interviewTip: 'Use `low + (high - low) / 2` instead of `(low + high) / 2` to avoid overflow.',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    cout << "Index: " << binarySearch({2, 5, 8, 12, 16, 23}, 12) << endl;
    return 0;
}`,
      java: `public class BinarySearchBasic {
    public static int search(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println("Index: " + search(new int[]{2, 5, 8, 12, 16, 23}, 12));
    }
}`,
      python: `def binary_search(arr: list[int], target: int) -> int:
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

print("Index:", binary_search([2, 5, 8, 12, 16, 23], 12))`,
    },
  },
  {
    id: 'entry-rotate-array',
    title: 'Rotate Array Right by K Steps',
    category: 'Arrays',
    difficulty: 'Medium',
    prompt: 'Shift every element of the array to the right by k positions in place.',
    sampleInput: 'arr = [1, 2, 3, 4, 5], k = 2',
    sampleOutput: '[4, 5, 1, 2, 3]',
    complexity: 'O(n) time · O(1) space',
    approach: 'Do 3 quick reverses: reverse whole array, reverse first k items, then reverse the rest.',
    steps: [
      'Normalize k = k % n so huge k values still work.',
      'Reverse the entire array [0..n-1].',
      'Reverse the first part [0..k-1].',
      'Reverse the remaining part [k..n-1].',
    ],
    interviewTip: 'This reversal trick is famous in TCS Digital, Infosys, and Zoho rounds.',
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'epam', 'zoho', 'ltimindtree'],
    code: {
      cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void rotateRight(vector<int>& arr, int k) {
    int n = (int)arr.size();
    if (n == 0) return;
    k %= n;
    reverse(arr.begin(), arr.end());
    reverse(arr.begin(), arr.begin() + k);
    reverse(arr.begin() + k, arr.end());
}

int main() {
    vector<int> arr = {1, 2, 3, 4, 5};
    rotateRight(arr, 2);
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
      java: `import java.util.Arrays;

public class RotateArray {
    private static void reverse(int[] a, int l, int r) {
        while (l < r) {
            int t = a[l]; a[l] = a[r]; a[r] = t;
            l++; r--;
        }
    }

    public static void rotateRight(int[] arr, int k) {
        int n = arr.length;
        if (n == 0) return;
        k %= n;
        reverse(arr, 0, n - 1);
        reverse(arr, 0, k - 1);
        reverse(arr, k, n - 1);
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        rotateRight(arr, 2);
        System.out.println(Arrays.toString(arr));
    }
}`,
      python: `def rotate_right(arr: list[int], k: int) -> list[int]:
    n = len(arr)
    if n == 0:
        return arr
    k %= n
    return arr[-k:] + arr[:-k] if k else arr[:]

print(rotate_right([1, 2, 3, 4, 5], 2))`,
    },
  },
  {
    id: 'entry-find-duplicates',
    title: 'Find All Duplicate Elements in Array',
    category: 'Arrays',
    difficulty: 'Easy',
    prompt: 'Print every value that appears more than once in an array.',
    sampleInput: '[4, 3, 2, 7, 8, 2, 3, 1]',
    sampleOutput: '[2, 3]',
    complexity: 'O(n) time · O(n) space',
    approach: 'Track seen items in a hash set; whenever you see a number again, add it to duplicates.',
    steps: [
      'Create two sets: `seen` and `dups`.',
      'Loop through each value x.',
      'If x is already in `seen`, insert it into `dups`; else add x to `seen`.',
    ],
    interviewTip: 'Using a second set for duplicates prevents printing the same duplicate twice if it appears 3+ times.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'epam', 'deloitte'],
    code: {
      cpp: `#include <iostream>
#include <unordered_set>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {4, 3, 2, 7, 8, 2, 3, 1};
    unordered_set<int> seen, dups;
    for (int x : arr) {
        if (!seen.insert(x).second) dups.insert(x);
    }
    for (int x : dups) cout << x << " ";
    cout << endl;
    return 0;
}`,
      java: `import java.util.*;

public class FindDuplicates {
    public static void main(String[] args) {
        int[] arr = {4, 3, 2, 7, 8, 2, 3, 1};
        Set<Integer> seen = new HashSet<>();
        Set<Integer> dups = new LinkedHashSet<>();
        for (int x : arr) {
            if (!seen.add(x)) dups.add(x);
        }
        System.out.println(dups);
    }
}`,
      python: `arr = [4, 3, 2, 7, 8, 2, 3, 1]
seen = set()
dups = []
for x in arr:
    if x in seen and x not in dups:
        dups.append(x)
    seen.add(x)
print(dups)`,
    },
  },
  {
    id: 'entry-first-non-repeating',
    title: 'First Non-Repeating Character',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Find the first character in a string that appears only once.',
    sampleInput: 'swiss',
    sampleOutput: 'w',
    complexity: 'O(n) time · O(k) space',
    approach: 'Count every character first, then scan the string again and return the first one with count 1.',
    steps: [
      'Loop 1: count each character in a map.',
      'Loop 2: check characters in original order.',
      'Return the first character whose count equals 1 (else none).',
    ],
    interviewTip: 'Two simple O(n) passes beat nested O(n²) loops every time.',
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'epam', 'zoho', 'deloitte'],
    code: {
      cpp: `#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

char firstUnique(const string& s) {
    unordered_map<char, int> freq;
    for (char c : s) freq[c]++;
    for (char c : s) if (freq[c] == 1) return c;
    return '_';
}

int main() {
    cout << firstUnique("swiss") << endl;
    return 0;
}`,
      java: `import java.util.*;

public class FirstUniqueChar {
    public static char firstUnique(String s) {
        Map<Character, Integer> freq = new LinkedHashMap<>();
        for (char c : s.toCharArray()) freq.put(c, freq.getOrDefault(c, 0) + 1);
        for (var e : freq.entrySet()) if (e.getValue() == 1) return e.getKey();
        return '_';
    }

    public static void main(String[] args) {
        System.out.println(firstUnique("swiss"));
    }
}`,
      python: `def first_unique(s: str) -> str:
    freq: dict[str, int] = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    for ch in s:
        if freq[ch] == 1:
            return ch
    return "_"

print(first_unique("swiss"))`,
    },
  },
  {
    id: 'entry-decimal-binary',
    title: 'Decimal to Binary Conversion',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Convert a non-negative integer into its binary (base-2) string without built-in formatters.',
    sampleInput: '13',
    sampleOutput: '1101',
    complexity: 'O(log n) time · O(log n) space',
    approach: 'Repeatedly divide by 2 and save each remainder, then read the remainders backward.',
    steps: [
      'If n == 0, return "0".',
      'While n > 0: append (n % 2) to the front of the result, then set n = n / 2.',
      'Return the final binary string.',
    ],
    interviewTip: 'Also know the reverse: multiply running value by 2 and add each bit to go Binary → Decimal.',
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'capgemini', 'zoho'],
    code: {
      cpp: `#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

string toBinary(int n) {
    if (n == 0) return "0";
    string bin;
    while (n > 0) {
        bin.push_back(char('0' + (n % 2)));
        n /= 2;
    }
    reverse(bin.begin(), bin.end());
    return bin;
}

int main() {
    cout << toBinary(13) << endl;
    return 0;
}`,
      java: `public class DecimalToBinary {
    public static String toBinary(int n) {
        if (n == 0) return "0";
        StringBuilder sb = new StringBuilder();
        while (n > 0) {
            sb.append(n % 2);
            n /= 2;
        }
        return sb.reverse().toString();
    }

    public static void main(String[] args) {
        System.out.println(toBinary(13));
    }
}`,
      python: `def to_binary(n: int) -> str:
    if n == 0:
        return "0"
    bits = []
    while n > 0:
        bits.append(str(n % 2))
        n //= 2
    return "".join(reversed(bits))

print(to_binary(13))`,
    },
  },
  {
    id: 'entry-power-of-two',
    title: 'Check Power of Two',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Check if a given integer n is an exact power of 2 (1, 2, 4, 8, 16, ...).',
    sampleInput: '16',
    sampleOutput: 'Yes',
    complexity: 'O(1) time · O(1) space',
    approach: 'A power of 2 has only one 1-bit in binary, so `n > 0 && (n & (n - 1)) == 0`.',
    steps: [
      'Return false if n <= 0.',
      'Compute n & (n - 1) — this clears the lowest set 1-bit.',
      'If the result is 0, n was a power of two.',
    ],
    interviewTip: 'Great one-line bitwise trick that always impresses technical interviewers.',
    companies: ['tcs', 'infosys', 'accenture', 'epam', 'zoho', 'persistent'],
    code: {
      cpp: `#include <iostream>
using namespace std;

bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}

int main() {
    cout << (isPowerOfTwo(16) ? "Yes" : "No") << endl;
    return 0;
}`,
      java: `public class PowerOfTwo {
    public static boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }

    public static void main(String[] args) {
        System.out.println(isPowerOfTwo(16) ? "Yes" : "No");
    }
}`,
      python: `def is_power_of_two(n: int) -> bool:
    return n > 0 and (n & (n - 1)) == 0

print("Yes" if is_power_of_two(16) else "No")`,
    },
  },
  {
    id: 'entry-count-words-titlecase',
    title: 'Count Words & Capitalize Each Word',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Count total words in a sentence and convert the first letter of each word to uppercase.',
    sampleInput: '"hello   world from java"',
    sampleOutput: 'Words: 4 | Title: Hello World From Java',
    complexity: 'O(n) time · O(n) space',
    approach: 'Walk through characters remembering whether the previous character was a space.',
    steps: [
      'Track a boolean `inWord = false`.',
      'When you see a non-space after a space, a new word starts: increment count and capitalize the letter.',
      'Reset `inWord = false` whenever you hit a space.',
    ],
    interviewTip: 'Handling multiple spaces cleanly is what separates a strong answer from a quick bug.',
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'hcl', 'hexaware'],
    code: {
      cpp: `#include <cctype>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "hello   world from cpp";
    int words = 0;
    bool inWord = false;
    string out;
    for (unsigned char ch : s) {
        if (isspace(ch)) {
            inWord = false;
        } else if (!inWord) {
            inWord = true;
            words++;
            if (!out.empty()) out += ' ';
            out += (char)toupper(ch);
        } else {
            out += (char)tolower(ch);
        }
    }
    cout << "Words: " << words << " | Title: " << out << endl;
    return 0;
}`,
      java: `public class WordCountTitle {
    public static void main(String[] args) {
        String s = "hello   world from java";
        String[] parts = s.trim().split("\\\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < parts.length; i++) {
            String w = parts[i];
            sb.append(Character.toUpperCase(w.charAt(0)))
              .append(w.substring(1).toLowerCase());
            if (i + 1 < parts.length) sb.append(' ');
        }
        System.out.println("Words: " + parts.length + " | Title: " + sb);
    }
}`,
      python: `s = "hello   world from python"
words = s.split()
title = " ".join(w.capitalize() for w in words)
print(f"Words: {len(words)} | Title: {title}")`,
    },
  },
  {
    id: 'entry-majority-element',
    title: 'Majority Element (Boyer-Moore Voting)',
    category: 'Arrays',
    difficulty: 'Medium',
    prompt: 'Find the element that appears more than ⌊n / 2⌋ times in an array using O(n) time and O(1) space.',
    sampleInput: '[2, 2, 1, 1, 1, 2, 2]',
    sampleOutput: '2',
    complexity: 'O(n) time · O(1) space',
    approach: 'Use Boyer-Moore Voting Algorithm to cancel out pairs of distinct elements, then verify the candidate.',
    steps: [
      'Initialize candidate = 0 and count = 0.',
      'For each x in arr: if count == 0, set candidate = x.',
      'If x == candidate, increment count; otherwise decrement count.',
      'Verify in a second pass that candidate appears strictly more than n / 2 times.',
    ],
    interviewTip: 'Always mention the verification pass — without it, the algorithm gives a wrong answer when no majority element exists.',
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'deloitte', 'epam', 'zoho'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int majorityElement(const vector<int>& arr) {
    int candidate = 0, count = 0;
    for (int x : arr) {
        if (count == 0) candidate = x;
        count += (x == candidate) ? 1 : -1;
    }
    int freq = 0;
    for (int x : arr) {
        if (x == candidate) freq++;
    }
    return (freq > (int)arr.size() / 2) ? candidate : -1;
}

int main() {
    vector<int> arr = {2, 2, 1, 1, 1, 2, 2};
    cout << majorityElement(arr) << endl;
    return 0;
}`,
      java: `public class MajorityElement {
    public static int findMajority(int[] arr) {
        int candidate = 0, count = 0;
        for (int x : arr) {
            if (count == 0) candidate = x;
            count += (x == candidate) ? 1 : -1;
        }
        int freq = 0;
        for (int x : arr) {
            if (x == candidate) freq++;
        }
        return (freq > arr.length / 2) ? candidate : -1;
    }

    public static void main(String[] args) {
        System.out.println(findMajority(new int[]{2, 2, 1, 1, 1, 2, 2}));
    }
}`,
      python: `def majority_element(arr: list[int]) -> int | None:
    candidate, count = 0, 0
    for x in arr:
        if count == 0:
            candidate = x
        count += 1 if x == candidate else -1
    return candidate if arr.count(candidate) > len(arr) // 2 else None

print(majority_element([2, 2, 1, 1, 1, 2, 2]))`,
    },
  },
  {
    id: 'entry-kadane-max-subarray',
    title: 'Maximum Subarray Sum (Kadane\'s Algorithm)',
    category: 'Arrays',
    difficulty: 'Medium',
    prompt: 'Find the contiguous subarray within a 1D integer array that has the largest sum.',
    sampleInput: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]',
    sampleOutput: '6',
    complexity: 'O(n) time · O(1) space',
    approach: 'At each element, either extend the previous subarray or start fresh from the current element.',
    steps: [
      'Initialize currSum = arr[0] and maxSum = arr[0].',
      'Loop i from 1 to n - 1.',
      'Set currSum = max(arr[i], currSum + arr[i]).',
      'Update maxSum = max(maxSum, currSum).',
    ],
    interviewTip: 'Initializing with arr[0] instead of 0 ensures all-negative arrays like [-5, -2, -8] correctly return -2.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'deloitte', 'epam', 'zoho'],
    code: {
      cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int maxSubarraySum(const vector<int>& arr) {
    int currSum = arr[0], maxSum = arr[0];
    for (size_t i = 1; i < arr.size(); i++) {
        currSum = max(arr[i], currSum + arr[i]);
        maxSum = max(maxSum, currSum);
    }
    return maxSum;
}

int main() {
    vector<int> arr = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << maxSubarraySum(arr) << endl;
    return 0;
}`,
      java: `public class KadaneAlgorithm {
    public static int maxSubarraySum(int[] arr) {
        int currSum = arr[0], maxSum = arr[0];
        for (int i = 1; i < arr.length; i++) {
            currSum = Math.max(arr[i], currSum + arr[i]);
            maxSum = Math.max(maxSum, currSum);
        }
        return maxSum;
    }

    public static void main(String[] args) {
        System.out.println(maxSubarraySum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
    }
}`,
      python: `def max_subarray_sum(arr: list[int]) -> int:
    curr_sum = max_sum = arr[0]
    for x in arr[1:]:
        curr_sum = max(x, curr_sum + x)
        max_sum = max(max_sum, curr_sum)
    return max_sum

print(max_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4]))`,
    },
  },
  {
    id: 'entry-longest-common-prefix',
    title: 'Longest Common Prefix',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Find the longest common prefix string amongst an array of strings. Return an empty string if there is none.',
    sampleInput: '["flower", "flow", "flight"]',
    sampleOutput: 'fl',
    complexity: 'O(S) time · O(1) extra space (S = total characters)',
    approach: 'Compare characters column by column across all strings using the first string as a reference.',
    steps: [
      'Return "" if the input array is empty.',
      'Loop index i through each character of strs[0].',
      'Check if every other string has length > i and matches strs[0][i].',
      'On the first mismatch or end of any string, return strs[0].substr(0, i).',
    ],
    interviewTip: 'Vertical scanning stops early on short mismatched strings, avoiding unnecessary comparisons.',
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'capgemini', 'epam', 'zoho'],
    code: {
      cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

string longestCommonPrefix(const vector<string>& strs) {
    if (strs.empty()) return "";
    for (size_t i = 0; i < strs[0].size(); i++) {
        char ch = strs[0][i];
        for (size_t j = 1; j < strs.size(); j++) {
            if (i >= strs[j].size() || strs[j][i] != ch) {
                return strs[0].substr(0, i);
            }
        }
    }
    return strs[0];
}

int main() {
    cout << longestCommonPrefix({"flower", "flow", "flight"}) << endl;
    return 0;
}`,
      java: `public class LongestCommonPrefix {
    public static String lcp(String[] strs) {
        if (strs.length == 0) return "";
        for (int i = 0; i < strs[0].length(); i++) {
            char ch = strs[0].charAt(i);
            for (int j = 1; j < strs.length; j++) {
                if (i >= strs[j].length() || strs[j].charAt(i) != ch) {
                    return strs[0].substring(0, i);
                }
            }
        }
        return strs[0];
    }

    public static void main(String[] args) {
        System.out.println(lcp(new String[]{"flower", "flow", "flight"}));
    }
}`,
      python: `def longest_common_prefix(strs: list[str]) -> str:
    if not strs:
        return ""
    for i, ch in enumerate(strs[0]):
        for s in strs[1:]:
            if i >= len(s) or s[i] != ch:
                return strs[0][:i]
    return strs[0]

print(longest_common_prefix(["flower", "flow", "flight"]))`,
    },
  },
  {
    id: 'entry-toggle-case',
    title: 'Toggle Case of Characters',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Convert every uppercase letter to lowercase and every lowercase letter to uppercase, leaving digits and symbols unchanged.',
    sampleInput: 'HeLLo WoRLd 123',
    sampleOutput: 'hEllO wOrlD 123',
    complexity: 'O(n) time · O(n) space',
    approach: 'Inspect each character and flip its case if it is an ASCII alphabet letter.',
    steps: [
      'Iterate over every character ch in the string.',
      'If ch is between a and z, convert it to uppercase.',
      'Else if ch is between A and Z, convert it to lowercase.',
      'Keep digits, spaces, and punctuation untouched.',
    ],
    interviewTip: 'You can mention the ASCII trick: uppercase and lowercase letters differ by 32 (or XOR with 32).',
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm'],
    code: {
      cpp: `#include <cctype>
#include <iostream>
#include <string>
using namespace std;

string toggleCase(string s) {
    for (char& ch : s) {
        unsigned char c = static_cast<unsigned char>(ch);
        if (islower(c)) ch = static_cast<char>(toupper(c));
        else if (isupper(c)) ch = static_cast<char>(tolower(c));
    }
    return s;
}

int main() {
    cout << toggleCase("HeLLo WoRLd 123") << endl;
    return 0;
}`,
      java: `public class ToggleCase {
    public static String toggleCase(String s) {
        StringBuilder sb = new StringBuilder(s.length());
        for (char ch : s.toCharArray()) {
            if (Character.isLowerCase(ch)) sb.append(Character.toUpperCase(ch));
            else if (Character.isUpperCase(ch)) sb.append(Character.toLowerCase(ch));
            else sb.append(ch);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(toggleCase("HeLLo WoRLd 123"));
    }
}`,
      python: `def toggle_case(s: str) -> str:
    out = []
    for ch in s:
        if ch.islower():
            out.append(ch.upper())
        elif ch.isupper():
            out.append(ch.lower())
        else:
            out.append(ch)
    return "".join(out)

print(toggle_case("HeLLo WoRLd 123"))`,
    },
  },
  {
    id: 'entry-check-pangram',
    title: 'Check Pangram String',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Determine whether a given sentence contains every English alphabet letter from a to z at least once.',
    sampleInput: 'The quick brown fox jumps over the lazy dog',
    sampleOutput: 'Pangram',
    complexity: 'O(n) time · O(1) space (26-element array)',
    approach: 'Track seen letters using a boolean array of size 26 and count unique letters until reaching 26.',
    steps: [
      'Create a boolean array `seen` of size 26 and set uniqueCount = 0.',
      'Convert each character to lowercase; ignore non-letters.',
      'If `seen[c - a]` is false, mark it true and increment uniqueCount.',
      'Return true early as soon as uniqueCount reaches 26.',
    ],
    interviewTip: 'You can also track seen letters with a single 32-bit integer bitmask and check if it equals (1 << 26) - 1.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'zoho'],
    code: {
      cpp: `#include <cctype>
#include <iostream>
#include <string>
using namespace std;

bool isPangram(const string& s) {
    bool seen[26] = {false};
    int count = 0;
    for (unsigned char ch : s) {
        char c = static_cast<char>(tolower(ch));
        if (c >= 'a' && c <= 'z' && !seen[c - 'a']) {
            seen[c - 'a'] = true;
            if (++count == 26) return true;
        }
    }
    return false;
}

int main() {
    string s = "The quick brown fox jumps over the lazy dog";
    cout << (isPangram(s) ? "Pangram" : "Not Pangram") << endl;
    return 0;
}`,
      java: `public class CheckPangram {
    public static boolean isPangram(String s) {
        boolean[] seen = new boolean[26];
        int count = 0;
        for (char ch : s.toCharArray()) {
            char c = Character.toLowerCase(ch);
            if (c >= 'a' && c <= 'z' && !seen[c - 'a']) {
                seen[c - 'a'] = true;
                if (++count == 26) return true;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        String s = "The quick brown fox jumps over the lazy dog";
        System.out.println(isPangram(s) ? "Pangram" : "Not Pangram");
    }
}`,
      python: `def is_pangram(s: str) -> bool:
    seen = set()
    for ch in s.lower():
        if "a" <= ch <= "z":
            seen.add(ch)
            if len(seen) == 26:
                return True
    return False

print("Pangram" if is_pangram("The quick brown fox jumps over the lazy dog") else "Not Pangram")`,
    },
  },
  {
    id: 'entry-remove-spaces',
    title: 'Remove All Spaces from String',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Remove all whitespace characters (spaces, tabs) from a string without using regex or built-in replace.',
    sampleInput: 'TCS  NQT   Coding',
    sampleOutput: 'TCSNQTCoding',
    complexity: 'O(n) time · O(1) extra space (in-place in C++)',
    approach: 'Use a write pointer to copy only non-whitespace characters forward in a single pass.',
    steps: [
      'Initialize write index = 0 (or an empty StringBuilder/list).',
      'Scan every character ch in the input string.',
      'If ch is not whitespace, copy it to the output position.',
      'Trim/return the resulting string.',
    ],
    interviewTip: 'Using isspace() handles tabs and newlines too, not just ASCII space character.',
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'capgemini', 'cognizant'],
    code: {
      cpp: `#include <cctype>
#include <iostream>
#include <string>
using namespace std;

string removeSpaces(string s) {
    size_t write = 0;
    for (size_t read = 0; read < s.size(); read++) {
        if (!isspace(static_cast<unsigned char>(s[read]))) {
            s[write++] = s[read];
        }
    }
    s.resize(write);
    return s;
}

int main() {
    cout << removeSpaces("TCS  NQT   Coding") << endl;
    return 0;
}`,
      java: `public class RemoveSpaces {
    public static String removeSpaces(String s) {
        StringBuilder sb = new StringBuilder(s.length());
        for (char ch : s.toCharArray()) {
            if (!Character.isWhitespace(ch)) sb.append(ch);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(removeSpaces("TCS  NQT   Coding"));
    }
}`,
      python: `def remove_spaces(s: str) -> str:
    return "".join(ch for ch in s if not ch.isspace())

print(remove_spaces("TCS  NQT   Coding"))`,
    },
  },
  {
    id: 'entry-binary-to-decimal',
    title: 'Binary to Decimal Conversion',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Convert a binary (base-2) string into its decimal integer value without built-in base conversion helpers.',
    sampleInput: '1101',
    sampleOutput: '13',
    complexity: 'O(n) time · O(1) space',
    approach: 'Scan bits from left to right, doubling the running result and adding the current bit each step.',
    steps: [
      'Initialize result = 0.',
      'For each character ch in the binary string: update result = result * 2 + (ch - 0).',
      'Return result after processing the final bit.',
    ],
    interviewTip: 'Scanning left-to-right avoids floating-point pow(2, i) and cleanly extends to any base.',
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'capgemini', 'zoho'],
    code: {
      cpp: `#include <iostream>
#include <string>
using namespace std;

long long binaryToDecimal(const string& bin) {
    long long result = 0;
    for (char ch : bin) {
        result = result * 2 + (ch - '0');
    }
    return result;
}

int main() {
    cout << binaryToDecimal("1101") << endl;
    return 0;
}`,
      java: `public class BinaryToDecimal {
    public static long toDecimal(String bin) {
        long result = 0;
        for (char ch : bin.toCharArray()) {
            result = result * 2 + (ch - '0');
        }
        return result;
    }

    public static void main(String[] args) {
        System.out.println(toDecimal("1101"));
    }
}`,
      python: `def binary_to_decimal(bin_str: str) -> int:
    result = 0
    for ch in bin_str:
        result = result * 2 + (ord(ch) - ord("0"))
    return result

print(binary_to_decimal("1101"))`,
    },
  },
  {
    id: 'entry-strong-number',
    title: 'Strong Number Check',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Check if a positive integer is a Strong (Krishnamurthy / Peterson) number, where the sum of the factorials of its digits equals the number itself (e.g., 145 = 1! + 4! + 5!).',
    sampleInput: '145',
    sampleOutput: 'Strong Number',
    complexity: 'O(d) time · O(1) space (d = number of digits)',
    approach: 'Precompute factorials for digits 0 through 9, then sum fact[digit] for every digit of the number.',
    steps: [
      'Return false if n <= 0.',
      'Use a fixed lookup array for 0! through 9!.',
      'Extract each digit with temp % 10 and add fact[digit] to sum.',
      'Compare sum with the original value n.',
    ],
    interviewTip: 'There are only four Strong numbers in base 10: 1, 2, 145, and 40585 — fun fact to mention!',
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm'],
    code: {
      cpp: `#include <iostream>
using namespace std;

bool isStrongNumber(int n) {
    if (n <= 0) return false;
    const int fact[10] = {1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880};
    int temp = n, sum = 0;
    while (temp > 0) {
        sum += fact[temp % 10];
        temp /= 10;
    }
    return sum == n;
}

int main() {
    cout << (isStrongNumber(145) ? "Strong Number" : "Not Strong Number") << endl;
    return 0;
}`,
      java: `public class StrongNumber {
    public static boolean isStrong(int n) {
        if (n <= 0) return false;
        int[] fact = {1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880};
        int temp = n, sum = 0;
        while (temp > 0) {
            sum += fact[temp % 10];
            temp /= 10;
        }
        return sum == n;
    }

    public static void main(String[] args) {
        System.out.println(isStrong(145) ? "Strong Number" : "Not Strong Number");
    }
}`,
      python: `def is_strong_number(n: int) -> bool:
    if n <= 0:
        return False
    fact = [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880]
    temp, total = n, 0
    while temp > 0:
        total += fact[temp % 10]
        temp //= 10
    return total == n

print("Strong Number" if is_strong_number(145) else "Not Strong Number")`,
    },
  },
  {
    id: 'entry-perfect-number',
    title: 'Perfect Number Check',
    category: 'Numbers & Logic',
    difficulty: 'Easy',
    prompt: 'Check if a positive integer equals the sum of all its proper positive divisors excluding itself (e.g., 28 = 1 + 2 + 4 + 7 + 14).',
    sampleInput: '28',
    sampleOutput: 'Perfect Number',
    complexity: 'O(√n) time · O(1) space',
    approach: 'Start sum at 1 and loop only up to √n, adding both i and n / i whenever i divides n.',
    steps: [
      'Return false if n <= 1.',
      'Initialize sum = 1 (since 1 is a proper divisor for all n > 1).',
      'Loop i from 2 while i * i <= n: if n % i == 0, add i and also add n / i if i != n / i.',
      'Return sum == n.',
    ],
    interviewTip: 'Do not double-count √n when n is a perfect square like 36 (check i != n / i).',
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm'],
    code: {
      cpp: `#include <iostream>
using namespace std;

bool isPerfectNumber(int n) {
    if (n <= 1) return false;
    int sum = 1;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            sum += i;
            if (i != n / i) sum += n / i;
        }
    }
    return sum == n;
}

int main() {
    cout << (isPerfectNumber(28) ? "Perfect Number" : "Not Perfect Number") << endl;
    return 0;
}`,
      java: `public class PerfectNumber {
    public static boolean isPerfect(int n) {
        if (n <= 1) return false;
        int sum = 1;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                sum += i;
                if (i != n / i) sum += n / i;
            }
        }
        return sum == n;
    }

    public static void main(String[] args) {
        System.out.println(isPerfect(28) ? "Perfect Number" : "Not Perfect Number");
    }
}`,
      python: `def is_perfect_number(n: int) -> bool:
    if n <= 1:
        return False
    total = 1
    i = 2
    while i * i <= n:
        if n % i == 0:
            total += i
            if i != n // i:
                total += n // i
        i += 1
    return total == n

print("Perfect Number" if is_perfect_number(28) else "Not Perfect Number")`,
    },
  },
  {
    id: 'entry-insertion-sort',
    title: 'Insertion Sort',
    category: 'Sorting & Searching',
    difficulty: 'Easy',
    prompt: 'Sort an array in ascending order using Insertion Sort by inserting each element into its proper position in the sorted left half.',
    sampleInput: '[12, 11, 13, 5, 6]',
    sampleOutput: '[5, 6, 11, 12, 13]',
    complexity: 'O(n²) worst · O(n) best (already sorted) · O(1) space',
    approach: 'Pick each element as `key` and shift larger elements in the sorted prefix one slot right before placing `key`.',
    steps: [
      'Loop i from 1 to n - 1 and save key = arr[i].',
      'Set j = i - 1.',
      'While j >= 0 and arr[j] > key, shift arr[j + 1] = arr[j] and decrement j.',
      'Place key at arr[j + 1].',
    ],
    interviewTip: 'Insertion Sort is stable and very fast on tiny or nearly sorted arrays — even Timsort uses it internally.',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& arr) {
    int n = (int)arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main() {
    vector<int> arr = {12, 11, 13, 5, 6};
    insertionSort(arr);
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
      java: `import java.util.Arrays;

public class InsertionSort {
    public static void sort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }

    public static void main(String[] args) {
        int[] arr = {12, 11, 13, 5, 6};
        sort(arr);
        System.out.println(Arrays.toString(arr));
    }
}`,
      python: `def insertion_sort(arr: list[int]) -> list[int]:
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr

print(insertion_sort([12, 11, 13, 5, 6]))`,
    },
  },
  {
    id: 'entry-selection-sort',
    title: 'Selection Sort',
    category: 'Sorting & Searching',
    difficulty: 'Easy',
    prompt: 'Sort an array in ascending order using Selection Sort by repeatedly placing the minimum unsorted element at the front.',
    sampleInput: '[64, 25, 12, 22, 11]',
    sampleOutput: '[11, 12, 22, 25, 64]',
    complexity: 'O(n²) time (all cases) · O(1) space',
    approach: 'Find the index of the smallest element in the unsorted suffix and swap it with index i.',
    steps: [
      'Loop i from 0 to n - 2.',
      'Assume minIdx = i.',
      'Scan j from i + 1 to n - 1 and update minIdx when arr[j] < arr[minIdx].',
      'Swap arr[i] and arr[minIdx] if minIdx != i.',
    ],
    interviewTip: 'Selection Sort performs at most n - 1 swaps, which is useful when write operations are expensive.',
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

void selectionSort(vector<int>& arr) {
    int n = (int)arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        if (minIdx != i) swap(arr[i], arr[minIdx]);
    }
}

int main() {
    vector<int> arr = {64, 25, 12, 22, 11};
    selectionSort(arr);
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
      java: `import java.util.Arrays;

public class SelectionSort {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) minIdx = j;
            }
            if (minIdx != i) {
                int temp = arr[i];
                arr[i] = arr[minIdx];
                arr[minIdx] = temp;
            }
        }
    }

    public static void main(String[] args) {
        int[] arr = {64, 25, 12, 22, 11};
        sort(arr);
        System.out.println(Arrays.toString(arr));
    }
}`,
      python: `def selection_sort(arr: list[int]) -> list[int]:
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        if min_idx != i:
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr

print(selection_sort([64, 25, 12, 22, 11]))`,
    },
  },
  {
    id: 'entry-first-last-occurrence',
    title: 'First & Last Occurrence in Sorted Array',
    category: 'Sorting & Searching',
    difficulty: 'Medium',
    prompt: 'Find the first and last index of a target value in a sorted array with duplicates in O(log n) time.',
    sampleInput: 'arr = [1, 2, 2, 2, 3, 4, 5], target = 2',
    sampleOutput: 'First: 1, Last: 3',
    complexity: 'O(log n) time · O(1) space',
    approach: 'Run modified Binary Search twice: keep searching left for the first occurrence and right for the last occurrence.',
    steps: [
      'Write a helper findBound(arr, target, findFirst).',
      'When arr[mid] == target, record ans = mid.',
      'If findFirst is true, set high = mid - 1 to keep looking left; otherwise set low = mid + 1.',
      'Call the helper twice and return both indices (or -1 if absent).',
    ],
    interviewTip: 'Count of target in a sorted array is simply last - first + 1 when target exists!',
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'deloitte', 'epam', 'zoho'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int findBound(const vector<int>& arr, int target, bool findFirst) {
    int low = 0, high = (int)arr.size() - 1, ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
            ans = mid;
            if (findFirst) high = mid - 1;
            else low = mid + 1;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return ans;
}

int main() {
    vector<int> arr = {1, 2, 2, 2, 3, 4, 5};
    int first = findBound(arr, 2, true);
    int last = findBound(arr, 2, false);
    cout << "First: " << first << ", Last: " << last << endl;
    return 0;
}`,
      java: `public class FirstLastOccurrence {
    public static int findBound(int[] arr, int target, boolean findFirst) {
        int low = 0, high = arr.length - 1, ans = -1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) {
                ans = mid;
                if (findFirst) high = mid - 1;
                else low = mid + 1;
            } else if (arr[mid] < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return ans;
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 2, 2, 3, 4, 5};
        System.out.println("First: " + findBound(arr, 2, true)
            + ", Last: " + findBound(arr, 2, false));
    }
}`,
      python: `def find_bound(arr: list[int], target: int, find_first: bool) -> int:
    low, high, ans = 0, len(arr) - 1, -1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            ans = mid
            if find_first:
                high = mid - 1
            else:
                low = mid + 1
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return ans

arr = [1, 2, 2, 2, 3, 4, 5]
print(f"First: {find_bound(arr, 2, True)}, Last: {find_bound(arr, 2, False)}")`,
    },
  },
  {
    id: 'entry-merge-sorted-arrays',
    title: 'Merge Two Sorted Arrays',
    category: 'Sorting & Searching',
    difficulty: 'Easy',
    prompt: 'Combine two already sorted arrays into a single sorted array in linear time.',
    sampleInput: 'a = [1, 3, 5, 7], b = [2, 4, 6, 8]',
    sampleOutput: '[1, 2, 3, 4, 5, 6, 7, 8]',
    complexity: 'O(n + m) time · O(n + m) space',
    approach: 'Use two pointers starting at index 0 of each array and always copy the smaller element first.',
    steps: [
      'Initialize i = 0, j = 0, and an empty result array.',
      'While both i < n and j < m, append the smaller of a[i] and b[j] and advance that pointer.',
      'Append any remaining elements from a.',
      'Append any remaining elements from b.',
    ],
    interviewTip: 'This exact merge step is the core engine behind Merge Sort.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'epam'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> mergeSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    res.reserve(a.size() + b.size());
    size_t i = 0, j = 0;
    while (i < a.size() && j < b.size()) {
        if (a[i] <= b[j]) res.push_back(a[i++]);
        else res.push_back(b[j++]);
    }
    while (i < a.size()) res.push_back(a[i++]);
    while (j < b.size()) res.push_back(b[j++]);
    return res;
}

int main() {
    vector<int> res = mergeSorted({1, 3, 5, 7}, {2, 4, 6, 8});
    for (int x : res) cout << x << " ";
    cout << endl;
    return 0;
}`,
      java: `import java.util.Arrays;

public class MergeSortedArrays {
    public static int[] merge(int[] a, int[] b) {
        int[] res = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length) {
            res[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
        }
        while (i < a.length) res[k++] = a[i++];
        while (j < b.length) res[k++] = b[j++];
        return res;
    }

    public static void main(String[] args) {
        int[] res = merge(new int[]{1, 3, 5, 7}, new int[]{2, 4, 6, 8});
        System.out.println(Arrays.toString(res));
    }
}`,
      python: `def merge_sorted(a: list[int], b: list[int]) -> list[int]:
    i = j = 0
    res = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            res.append(a[i])
            i += 1
        else:
            res.append(b[j])
            j += 1
    res.extend(a[i:])
    res.extend(b[j:])
    return res

print(merge_sorted([1, 3, 5, 7], [2, 4, 6, 8]))`,
    },
  },
  {
    id: 'entry-two-sum',
    title: 'Two Sum (Pair with Target Sum)',
    category: 'Arrays',
    difficulty: 'Easy',
    prompt: 'Given an integer array and a target sum, return the indices of the two elements that add up to target.',
    sampleInput: 'nums = [2, 7, 11, 15], target = 9',
    sampleOutput: '[0, 1]',
    complexity: 'O(n) time · O(n) space',
    approach: 'Store each visited number and its index in a hash map while checking if its complement (target - x) was already seen.',
    steps: [
      'Initialize an empty hash map value -> index.',
      'For each index i and value x = nums[i]: compute complement = target - x.',
      'If complement exists in the map, return [map[complement], i].',
      'Otherwise store map[x] = i and continue.',
    ],
    interviewTip: 'Checking the map before inserting prevents accidentally pairing an element with itself.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'deloitte', 'epam', 'zoho'],
    code: {
      cpp: `#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}

int main() {
    vector<int> ans = twoSum({2, 7, 11, 15}, 9);
    cout << "[" << ans[0] << ", " << ans[1] << "]" << endl;
    return 0;
}`,
      java: `import java.util.*;

public class TwoSum {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) return new int[]{seen.get(need), i};
            seen.put(nums[i], i);
        }
        return new int[]{};
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));
    }
}`,
      python: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return []

print(two_sum([2, 7, 11, 15], 9))`,
    },
  },
  {
    id: 'entry-best-time-stock',
    title: 'Best Time to Buy & Sell Stock',
    category: 'Arrays',
    difficulty: 'Easy',
    prompt: 'Given daily stock prices, find the maximum profit from one buy followed by one sell on a later day (0 if no profit possible).',
    sampleInput: '[7, 1, 5, 3, 6, 4]',
    sampleOutput: '5',
    complexity: 'O(n) time · O(1) space',
    approach: 'Track the lowest price seen so far and update the maximum profit if selling today beats it.',
    steps: [
      'Initialize minPrice = prices[0] and maxProfit = 0.',
      'Loop through each price p starting from index 1.',
      'Update maxProfit = max(maxProfit, p - minPrice).',
      'Update minPrice = min(minPrice, p).',
    ],
    interviewTip: 'You can only sell after buying — tracking the running minimum guarantees buy index < sell index.',
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'deloitte', 'epam', 'zoho'],
    code: {
      cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int maxProfit(const vector<int>& prices) {
    if (prices.empty()) return 0;
    int minPrice = prices[0], best = 0;
    for (size_t i = 1; i < prices.size(); i++) {
        best = max(best, prices[i] - minPrice);
        minPrice = min(minPrice, prices[i]);
    }
    return best;
}

int main() {
    cout << maxProfit({7, 1, 5, 3, 6, 4}) << endl;
    return 0;
}`,
      java: `public class BestTimeStock {
    public static int maxProfit(int[] prices) {
        if (prices.length == 0) return 0;
        int minPrice = prices[0], best = 0;
        for (int i = 1; i < prices.length; i++) {
            best = Math.max(best, prices[i] - minPrice);
            minPrice = Math.min(minPrice, prices[i]);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(maxProfit(new int[]{7, 1, 5, 3, 6, 4}));
    }
}`,
      python: `def max_profit(prices: list[int]) -> int:
    if not prices:
        return 0
    min_price, best = prices[0], 0
    for p in prices[1:]:
        best = max(best, p - min_price)
        min_price = min(min_price, p)
    return best

print(max_profit([7, 1, 5, 3, 6, 4]))`,
    },
  },
  {
    id: 'entry-array-equilibrium',
    title: 'Equilibrium Index of Array',
    category: 'Arrays',
    difficulty: 'Medium',
    prompt: 'Find an index i where the sum of elements strictly to its left equals the sum of elements strictly to its right (-1 if none exists).',
    sampleInput: '[1, 7, 3, 6, 5, 6]',
    sampleOutput: '3',
    complexity: 'O(n) time · O(1) space',
    approach: 'Compute the total sum first, then scan left-to-right maintaining leftSum and deriving rightSum = total - leftSum - arr[i].',
    steps: [
      'Calculate totalSum of all elements in the array.',
      'Initialize leftSum = 0.',
      'For each index i: if leftSum == totalSum - leftSum - arr[i], return i.',
      'Add arr[i] to leftSum and continue; return -1 if no index matches.',
    ],
    interviewTip: 'Use 64-bit integers for totalSum and leftSum to prevent overflow on large arrays.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'epam', 'zoho'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int equilibriumIndex(const vector<int>& arr) {
    long long total = 0, leftSum = 0;
    for (int x : arr) total += x;
    for (size_t i = 0; i < arr.size(); i++) {
        if (leftSum == total - leftSum - arr[i]) return (int)i;
        leftSum += arr[i];
    }
    return -1;
}

int main() {
    cout << equilibriumIndex({1, 7, 3, 6, 5, 6}) << endl;
    return 0;
}`,
      java: `public class EquilibriumIndex {
    public static int findEquilibrium(int[] arr) {
        long total = 0, leftSum = 0;
        for (int x : arr) total += x;
        for (int i = 0; i < arr.length; i++) {
            if (leftSum == total - leftSum - arr[i]) return i;
            leftSum += arr[i];
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(findEquilibrium(new int[]{1, 7, 3, 6, 5, 6}));
    }
}`,
      python: `def equilibrium_index(arr: list[int]) -> int:
    total = sum(arr)
    left_sum = 0
    for i, x in enumerate(arr):
        if left_sum == total - left_sum - x:
            return i
        left_sum += x
    return -1

print(equilibrium_index([1, 7, 3, 6, 5, 6]))`,
    },
  },
  {
    id: 'entry-remove-duplicate-chars',
    title: 'Remove Duplicate Characters from String',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Remove repeated characters from a string while keeping the first occurrence of each character in order.',
    sampleInput: 'programming',
    sampleOutput: 'progamin',
    complexity: 'O(n) time · O(k) space (k = unique characters)',
    approach: 'Maintain a seen lookup table (256-slot array or set) and append each character only the first time it appears.',
    steps: [
      'Initialize a boolean array/set `seen` and an empty result string.',
      'Loop through each character ch in the input string.',
      'If ch has not been seen yet, mark it seen and append it to result.',
      'Return result.',
    ],
    interviewTip: 'Use unsigned char indexing in C++ so extended ASCII characters never cause negative array indices.',
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm'],
    code: {
      cpp: `#include <iostream>
#include <string>
using namespace std;

string removeDuplicateChars(const string& s) {
    bool seen[256] = {false};
    string result;
    for (unsigned char ch : s) {
        if (!seen[ch]) {
            seen[ch] = true;
            result.push_back(static_cast<char>(ch));
        }
    }
    return result;
}

int main() {
    cout << removeDuplicateChars("programming") << endl;
    return 0;
}`,
      java: `import java.util.*;

public class RemoveDuplicateChars {
    public static String removeDuplicates(String s) {
        Set<Character> seen = new HashSet<>();
        StringBuilder sb = new StringBuilder();
        for (char ch : s.toCharArray()) {
            if (seen.add(ch)) sb.append(ch);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(removeDuplicates("programming"));
    }
}`,
      python: `def remove_duplicate_chars(s: str) -> str:
    seen = set()
    result = []
    for ch in s:
        if ch not in seen:
            seen.add(ch)
            result.append(ch)
    return "".join(result)

print(remove_duplicate_chars("programming"))`,
    },
  },
  {
    id: 'entry-string-rotation',
    title: 'Check if Strings are Rotations',
    category: 'Strings',
    difficulty: 'Easy',
    prompt: 'Determine whether string b can be formed by rotating string a circularly (e.g., "cdab" is a rotation of "abcd").',
    sampleInput: '"abcd", "cdab"',
    sampleOutput: 'Rotation',
    complexity: 'O(n) time · O(n) space',
    approach: 'Every rotation of string a appears as a contiguous substring of a + a when both strings have equal length.',
    steps: [
      'If lengths of a and b differ, return false immediately.',
      'Build doubled = a + a.',
      'Check if b exists as a substring inside doubled.',
    ],
    interviewTip: 'Never forget the equal-length check — "ab" is a substring of "abcdabcd" even though it is not a rotation!',
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'capgemini', 'epam', 'zoho'],
    code: {
      cpp: `#include <iostream>
#include <string>
using namespace std;

bool areRotations(const string& a, const string& b) {
    if (a.size() != b.size()) return false;
    string doubled = a + a;
    return doubled.find(b) != string::npos;
}

int main() {
    cout << (areRotations("abcd", "cdab") ? "Rotation" : "Not Rotation") << endl;
    return 0;
}`,
      java: `public class StringRotation {
    public static boolean areRotations(String a, String b) {
        return a.length() == b.length() && (a + a).contains(b);
    }

    public static void main(String[] args) {
        System.out.println(areRotations("abcd", "cdab") ? "Rotation" : "Not Rotation");
    }
}`,
      python: `def are_rotations(a: str, b: str) -> bool:
    return len(a) == len(b) and b in (a + a)

print("Rotation" if are_rotations("abcd", "cdab") else "Not Rotation")`,
    },
  },
  {
    id: 'entry-primes-in-range',
    title: 'All Prime Numbers up to N (Sieve)',
    category: 'Numbers & Logic',
    difficulty: 'Medium',
    prompt: 'Print all prime numbers from 2 up to N efficiently using the Sieve of Eratosthenes.',
    sampleInput: '20',
    sampleOutput: '2 3 5 7 11 13 17 19',
    complexity: 'O(n log log n) time · O(n) space',
    approach: 'Assume all numbers >= 2 are prime, then mark multiples of each discovered prime p starting from p * p as composite.',
    steps: [
      'Create a boolean array `isPrime` of size n + 1 initialized to true; mark 0 and 1 false.',
      'Loop p from 2 while p * p <= n.',
      'If isPrime[p] is true, mark all multiples p*p, p*p+p, ... up to n as false.',
      'Collect and print every index still marked true.',
    ],
    interviewTip: 'Explain why crossing out starts at p * p: smaller multiples like 2p or 3p were already crossed out by smaller primes.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'deloitte', 'zoho'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

void printPrimes(int n) {
    vector<bool> isPrime(n + 1, true);
    if (n >= 0) isPrime[0] = false;
    if (n >= 1) isPrime[1] = false;
    for (int p = 2; p * p <= n; p++) {
        if (isPrime[p]) {
            for (int m = p * p; m <= n; m += p) isPrime[m] = false;
        }
    }
    bool first = true;
    for (int i = 2; i <= n; i++) {
        if (isPrime[i]) {
            if (!first) cout << " ";
            cout << i;
            first = false;
        }
    }
    cout << endl;
}

int main() {
    printPrimes(20);
    return 0;
}`,
      java: `import java.util.Arrays;

public class SieveOfEratosthenes {
    public static void printPrimes(int n) {
        boolean[] isPrime = new boolean[n + 1];
        Arrays.fill(isPrime, true);
        if (n >= 0) isPrime[0] = false;
        if (n >= 1) isPrime[1] = false;
        for (int p = 2; p * p <= n; p++) {
            if (isPrime[p]) {
                for (int m = p * p; m <= n; m += p) isPrime[m] = false;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 2; i <= n; i++) {
            if (isPrime[i]) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(i);
            }
        }
        System.out.println(sb);
    }

    public static void main(String[] args) {
        printPrimes(20);
    }
}`,
      python: `def print_primes(n: int) -> None:
    is_prime = [True] * (n + 1)
    if n >= 0:
        is_prime[0] = False
    if n >= 1:
        is_prime[1] = False
    p = 2
    while p * p <= n:
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
        p += 1
    print(" ".join(str(i) for i in range(2, n + 1) if is_prime[i]))

print_primes(20)`,
    },
  },
  {
    id: 'entry-search-insert-position',
    title: 'Search Insert Position in Sorted Array',
    category: 'Sorting & Searching',
    difficulty: 'Easy',
    prompt: 'Return the index of target in a sorted array of distinct integers, or the index where it would be inserted to keep the array sorted.',
    sampleInput: 'arr = [1, 3, 5, 6], target = 4',
    sampleOutput: '2',
    complexity: 'O(log n) time · O(1) space',
    approach: 'Use standard Binary Search; when the loop ends without an exact match, `low` points directly to the insertion index.',
    steps: [
      'Set low = 0 and high = n - 1.',
      'While low <= high, compute mid = low + (high - low) / 2.',
      'If arr[mid] == target return mid; if arr[mid] < target set low = mid + 1; else set high = mid - 1.',
      'Return low after the loop terminates.',
    ],
    interviewTip: 'Notice how `low` automatically handles inserting before index 0 and after index n - 1.',
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'epam'],
    code: {
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int searchInsert(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return low;
}

int main() {
    cout << searchInsert({1, 3, 5, 6}, 4) << endl;
    return 0;
}`,
      java: `public class SearchInsertPosition {
    public static int searchInsert(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return low;
    }

    public static void main(String[] args) {
        System.out.println(searchInsert(new int[]{1, 3, 5, 6}, 4));
    }
}`,
      python: `def search_insert(arr: list[int], target: int) -> int:
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return low

print(search_insert([1, 3, 5, 6], 4))`,
    },
  },
];
