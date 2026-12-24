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
];
