import { PracticeTopicGroup } from './types';

export const TOPICS_04: PracticeTopicGroup[] = [
  {
    id: 'recursion',
    order: 4,
    title: 'Recursion',
    icon: 'f()',
    description: 'Base cases, call stacks, subsets, permutations, and divide & conquer.',
    questions: [
      {
        id: 'rec-1',
        title: 'What is recursion? What are base and recursive cases?',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Recursion is a technique where a function calls itself to solve smaller instances of the same problem. The base case stops recursion to prevent infinite calls, while the recursive case shrinks the problem toward the base case.',
        sampleInput: 'n = 5',
        sampleOutput: 'Recursive steps for n=5: 5',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int countdown(int n) {
    if (n <= 0) return 0;        // base case
    return 1 + countdown(n - 1); // recursive case
}

int main() {
    int n = 5;
    cout << "Recursive steps for n=" << n << ": " << countdown(n) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int countdown(int n) {
        if (n <= 0) return 0;        // base case
        return 1 + countdown(n - 1); // recursive case
    }

    public static void main(String[] args) {
        int n = 5;
        System.out.println("Recursive steps for n=" + n + ": " + countdown(n));
    }
}`,
          python: `def countdown(n):
    if n <= 0:                   # base case
        return 0
    return 1 + countdown(n - 1)  # recursive case


if __name__ == "__main__":
    n = 5
    print(f"Recursive steps for n={n}: {countdown(n)}")`,
        },
      },
      {
        id: 'rec-2',
        title: 'Find the factorial of a number using recursion.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'By definition, n! = n × (n - 1)! with the base case 0! = 1! = 1. Each recursive call reduces n by 1 until reaching the base case.',
        sampleInput: 'n = 5',
        sampleOutput: '120',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

long long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main() {
    int n = 5;
    cout << n << "! = " << factorial(n) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static long factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        int n = 5;
        System.out.println(n + "! = " + factorial(n));
    }
}`,
          python: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)


if __name__ == "__main__":
    n = 5
    print(f"{n}! = {factorial(n)}")`,
        },
      },
      {
        id: 'rec-3',
        title: 'Compute the nth Fibonacci number using recursion.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Each Fibonacci number is the sum of the previous two: F(n) = F(n - 1) + F(n - 2), with base cases F(0) = 0 and F(1) = 1. Naive recursion recomputes subproblems in exponential time.',
        sampleInput: 'n = 7',
        sampleOutput: '13',
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    int n = 7;
    cout << "F(" << n << ") = " << fib(n) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        int n = 7;
        System.out.println("F(" + n + ") = " + fib(n));
    }
}`,
          python: `def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)


if __name__ == "__main__":
    n = 7
    print(f"F({n}) = {fib(n)}")`,
        },
      },
      {
        id: 'rec-4',
        title: 'Calculate the sum of digits of a number using recursion.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Peel off the last digit with n % 10 and add it to the recursive sum of the remaining digits n / 10. Stop when n becomes 0.',
        sampleInput: 'n = -12345',
        sampleOutput: '15',
        timeComplexity: 'O(log₁₀ n)',
        spaceComplexity: 'O(log₁₀ n) call stack',
        solutions: {
          cpp: `#include <cstdlib>
#include <iostream>
using namespace std;

int sumOfDigits(int n) {
    n = abs(n);
    if (n == 0) return 0;
    return (n % 10) + sumOfDigits(n / 10);
}

int main() {
    int n = -12345;
    cout << "Sum of digits of " << n << " = " << sumOfDigits(n) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int sumOfDigits(int n) {
        n = Math.abs(n);
        if (n == 0) return 0;
        return (n % 10) + sumOfDigits(n / 10);
    }

    public static void main(String[] args) {
        int n = -12345;
        System.out.println("Sum of digits of " + n + " = " + sumOfDigits(n));
    }
}`,
          python: `def sum_of_digits(n):
    n = abs(n)
    if n == 0:
        return 0
    return (n % 10) + sum_of_digits(n // 10)


if __name__ == "__main__":
    n = -12345
    print(f"Sum of digits of {n} = {sum_of_digits(n)}")`,
        },
      },
      {
        id: 'rec-5',
        title: 'Reverse a number using recursion.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Pass an accumulator holding the reversed value built so far. On each call, shift the accumulator left by one decimal digit (acc * 10 + n % 10) and recurse on n / 10 until n is 0.',
        sampleInput: 'n = -12345',
        sampleOutput: '-54321',
        timeComplexity: 'O(log₁₀ n)',
        spaceComplexity: 'O(log₁₀ n) call stack',
        solutions: {
          cpp: `#include <cstdlib>
#include <iostream>
using namespace std;

int reverseHelper(int n, int acc) {
    if (n == 0) return acc;
    return reverseHelper(n / 10, acc * 10 + (n % 10));
}

int reverseNumber(int n) {
    int sign = n < 0 ? -1 : 1;
    return sign * reverseHelper(abs(n), 0);
}

int main() {
    int n = -12345;
    cout << "Reversed " << n << " = " << reverseNumber(n) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int reverseHelper(int n, int acc) {
        if (n == 0) return acc;
        return reverseHelper(n / 10, acc * 10 + (n % 10));
    }

    static int reverseNumber(int n) {
        int sign = n < 0 ? -1 : 1;
        return sign * reverseHelper(Math.abs(n), 0);
    }

    public static void main(String[] args) {
        int n = -12345;
        System.out.println("Reversed " + n + " = " + reverseNumber(n));
    }
}`,
          python: `def reverse_number(n, acc=None):
    if acc is None:
        sign = -1 if n < 0 else 1
        return sign * reverse_number(abs(n), 0)
    if n == 0:
        return acc
    return reverse_number(n // 10, acc * 10 + (n % 10))


if __name__ == "__main__":
    n = -12345
    print(f"Reversed {n} = {reverse_number(n)}")`,
        },
      },
      {
        id: 'rec-6',
        title: 'Check if a string is a palindrome using recursion.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Compare characters at indices l and r. If l >= r, return true; if the characters mismatch, return false; otherwise recurse inward on (l + 1, r - 1).',
        sampleInput: 's = "racecar", s2 = "hello"',
        sampleOutput: 'racecar -> true, hello -> false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

bool isPalRec(const string& s, int l, int r) {
    if (l >= r) return true;
    if (s[l] != s[r]) return false;
    return isPalRec(s, l + 1, r - 1);
}

int main() {
    string s = "racecar";
    cout << s << " -> " << (isPalRec(s, 0, (int)s.size() - 1) ? "true" : "false") << "\\n";
    string s2 = "hello";
    cout << s2 << " -> " << (isPalRec(s2, 0, (int)s2.size() - 1) ? "true" : "false") << "\\n";
    return 0;
}`,
          java: `public class Main {
    static boolean isPalRec(String s, int l, int r) {
        if (l >= r) return true;
        if (s.charAt(l) != s.charAt(r)) return false;
        return isPalRec(s, l + 1, r - 1);
    }

    public static void main(String[] args) {
        String s = "racecar";
        System.out.println(s + " -> " + isPalRec(s, 0, s.length() - 1));
        String s2 = "hello";
        System.out.println(s2 + " -> " + isPalRec(s2, 0, s2.length() - 1));
    }
}`,
          python: `def is_pal_rec(s, l, r):
    if l >= r:
        return True
    if s[l] != s[r]:
        return False
    return is_pal_rec(s, l + 1, r - 1)


if __name__ == "__main__":
    for s in ("racecar", "hello"):
        print(f"{s} -> {is_pal_rec(s, 0, len(s) - 1)}")`,
        },
      },
      {
        id: 'rec-7',
        title: 'Implement power function (x^n) using recursion.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Use binary exponentiation: compute half = x^(n/2) once and square it, multiplying by an extra x when n is odd. Handle negative exponents by inverting x and negating n using a wider integer type.',
        sampleInput: 'x = 2.0, n = 10; x = 2.0, n = -2',
        sampleOutput: '2^10 = 1024, 2^-2 = 0.25',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(log n) call stack',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

double fastPow(double x, long long n) {
    if (n == 0) return 1.0;
    if (n < 0) return fastPow(1.0 / x, -n);
    double half = fastPow(x, n / 2);
    return (n % 2 == 0) ? half * half : half * half * x;
}

int main() {
    cout << "2^10 = " << fastPow(2.0, 10) << "\\n";
    cout << "2^-2 = " << fastPow(2.0, -2) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static double fastPow(double x, long n) {
        if (n == 0) return 1.0;
        if (n < 0) return fastPow(1.0 / x, -n);
        double half = fastPow(x, n / 2);
        return (n % 2 == 0) ? half * half : half * half * x;
    }

    public static void main(String[] args) {
        System.out.println("2^10 = " + fastPow(2.0, 10));
        System.out.println("2^-2 = " + fastPow(2.0, -2));
    }
}`,
          python: `def fast_pow(x, n):
    if n == 0:
        return 1.0
    if n < 0:
        return fast_pow(1.0 / x, -n)
    half = fast_pow(x, n // 2)
    return half * half if n % 2 == 0 else half * half * x


if __name__ == "__main__":
    print(f"2^10 = {fast_pow(2.0, 10)}")
    print(f"2^-2 = {fast_pow(2.0, -2)}")`,
        },
      },
      {
        id: 'rec-8',
        title: 'Print all subsets of a set using recursion.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'At every index, make two recursive choices: exclude the current element or include it in the running subset. When index reaches n, output the formed subset, generating all 2^n subsets.',
        sampleInput: 'a[] = [1, 2, 3]',
        sampleOutput: '[], [3], [2], [2, 3], [1], [1, 3], [1, 2], [1, 2, 3]',
        timeComplexity: 'O(n · 2^n)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

void subsetsRec(const vector<int>& a, int i, vector<int>& cur,
                vector<vector<int>>& res) {
    if (i == (int)a.size()) {
        res.push_back(cur);
        return;
    }
    subsetsRec(a, i + 1, cur, res); // exclude
    cur.push_back(a[i]);
    subsetsRec(a, i + 1, cur, res); // include
    cur.pop_back();
}

int main() {
    vector<int> a = {1, 2, 3};
    vector<int> cur;
    vector<vector<int>> res;
    subsetsRec(a, 0, cur, res);

    for (const auto& sub : res) {
        cout << "[";
        for (int i = 0; i < (int)sub.size(); i++) {
            cout << sub[i] << (i + 1 < (int)sub.size() ? ", " : "");
        }
        cout << "]\\n";
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void subsetsRec(int[] a, int i, List<Integer> cur,
                           List<List<Integer>> res) {
        if (i == a.length) {
            res.add(new ArrayList<>(cur));
            return;
        }
        subsetsRec(a, i + 1, cur, res); // exclude
        cur.add(a[i]);
        subsetsRec(a, i + 1, cur, res); // include
        cur.remove(cur.size() - 1);
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        List<List<Integer>> res = new ArrayList<>();
        subsetsRec(a, 0, new ArrayList<>(), res);
        for (List<Integer> sub : res) {
            System.out.println(sub);
        }
    }
}`,
          python: `def generate_subsets(a):
    res = []

    def dfs(i, cur):
        if i == len(a):
            res.append(cur[:])
            return
        dfs(i + 1, cur)  # exclude
        cur.append(a[i])
        dfs(i + 1, cur)  # include
        cur.pop()

    dfs(0, [])
    return res


if __name__ == "__main__":
    a = [1, 2, 3]
    for sub in generate_subsets(a):
        print(sub)`,
        },
      },
      {
        id: 'rec-9',
        title: 'Tower of Hanoi problem.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'To move n disks from source to target using aux: move the top n - 1 disks from source to aux, move disk n directly to target, then move the n - 1 disks from aux to target. Total moves equal 2^n - 1.',
        sampleInput: "n = 3, src = 'A', aux = 'B', dst = 'C'",
        sampleOutput:
          'Move disk 1: A -> C\nMove disk 2: A -> B\nMove disk 1: C -> B\nMove disk 3: A -> C\nMove disk 1: B -> A\nMove disk 2: B -> C\nMove disk 1: A -> C',
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

void hanoi(int n, char src, char aux, char dst) {
    if (n == 0) return;
    hanoi(n - 1, src, dst, aux);
    cout << "Move disk " << n << ": " << src << " -> " << dst << "\\n";
    hanoi(n - 1, aux, src, dst);
}

int main() {
    int n = 3;
    hanoi(n, 'A', 'B', 'C');
    return 0;
}`,
          java: `public class Main {
    static void hanoi(int n, char src, char aux, char dst) {
        if (n == 0) return;
        hanoi(n - 1, src, dst, aux);
        System.out.println("Move disk " + n + ": " + src + " -> " + dst);
        hanoi(n - 1, aux, src, dst);
    }

    public static void main(String[] args) {
        int n = 3;
        hanoi(n, 'A', 'B', 'C');
    }
}`,
          python: `def hanoi(n, src, aux, dst):
    if n == 0:
        return
    hanoi(n - 1, src, dst, aux)
    print(f"Move disk {n}: {src} -> {dst}")
    hanoi(n - 1, aux, src, dst)


if __name__ == "__main__":
    n = 3
    hanoi(n, "A", "B", "C")`,
        },
      },
      {
        id: 'rec-10',
        title: 'Generate all balanced parentheses of n pairs.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Track the counts of open and close parentheses placed so far. Add "(" while open < n, and add ")" while close < open so every prefix stays valid; emit the string when its length hits 2n.',
        sampleInput: 'n = 3',
        sampleOutput: '((())), (()()), (())(), ()(()), ()()()',
        timeComplexity: 'O(C_n · n) (Catalan)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

void genParen(int n, int open, int close, string& cur, vector<string>& res) {
    if ((int)cur.size() == 2 * n) {
        res.push_back(cur);
        return;
    }
    if (open < n) {
        cur.push_back('(');
        genParen(n, open + 1, close, cur, res);
        cur.pop_back();
    }
    if (close < open) {
        cur.push_back(')');
        genParen(n, open, close + 1, cur, res);
        cur.pop_back();
    }
}

int main() {
    int n = 3;
    string cur;
    vector<string> res;
    genParen(n, 0, 0, cur, res);
    for (const string& s : res) {
        cout << s << "\\n";
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void genParen(int n, int open, int close, StringBuilder cur, List<String> res) {
        if (cur.length() == 2 * n) {
            res.add(cur.toString());
            return;
        }
        if (open < n) {
            cur.append('(');
            genParen(n, open + 1, close, cur, res);
            cur.deleteCharAt(cur.length() - 1);
        }
        if (close < open) {
            cur.append(')');
            genParen(n, open, close + 1, cur, res);
            cur.deleteCharAt(cur.length() - 1);
        }
    }

    public static void main(String[] args) {
        int n = 3;
        List<String> res = new ArrayList<>();
        genParen(n, 0, 0, new StringBuilder(), res);
        for (String s : res) {
            System.out.println(s);
        }
    }
}`,
          python: `def generate_parentheses(n):
    res = []

    def backtrack(open_cnt, close_cnt, cur):
        if len(cur) == 2 * n:
            res.append("".join(cur))
            return
        if open_cnt < n:
            cur.append("(")
            backtrack(open_cnt + 1, close_cnt, cur)
            cur.pop()
        if close_cnt < open_cnt:
            cur.append(")")
            backtrack(open_cnt, close_cnt + 1, cur)
            cur.pop()

    backtrack(0, 0, [])
    return res


if __name__ == "__main__":
    n = 3
    for s in generate_parentheses(n):
        print(s)`,
        },
      },
      {
        id: 'rec-11',
        title: 'Find GCD of two numbers using recursion.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Euclidean algorithm relies on gcd(a, b) = gcd(b, a % b) with the base case gcd(a, 0) = |a|. Each step drastically shrinks the remainder in logarithmic steps.',
        sampleInput: 'a = 48, b = 18',
        sampleOutput: '6',
        timeComplexity: 'O(log min(a, b))',
        spaceComplexity: 'O(log min(a, b))',
        solutions: {
          cpp: `#include <cstdlib>
#include <iostream>
using namespace std;

int gcd(int a, int b) {
    a = abs(a);
    b = abs(b);
    return b == 0 ? a : gcd(b, a % b);
}

int main() {
    int a = 48, b = 18;
    cout << "gcd(" << a << ", " << b << ") = " << gcd(a, b) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int gcd(int a, int b) {
        a = Math.abs(a);
        b = Math.abs(b);
        return b == 0 ? a : gcd(b, a % b);
    }

    public static void main(String[] args) {
        int a = 48, b = 18;
        System.out.println("gcd(" + a + ", " + b + ") = " + gcd(a, b));
    }
}`,
          python: `def gcd(a, b):
    a, b = abs(a), abs(b)
    return a if b == 0 else gcd(b, a % b)


if __name__ == "__main__":
    a, b = 48, 18
    print(f"gcd({a}, {b}) = {gcd(a, b)}")`,
        },
      },
      {
        id: 'rec-12',
        title: 'Count the number of ways to climb stairs (1 or 2 steps).',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'To reach step n you must come from step n - 1 or n - 2, giving ways(n) = ways(n - 1) + ways(n - 2) with base cases ways(0) = 1 and ways(1) = 1. Adding memoization reduces runtime from exponential to linear.',
        sampleInput: 'n = 5',
        sampleOutput: '8',
        timeComplexity: 'O(n) memoized (O(2^n) naive)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int climbStairs(int n, vector<int>& memo) {
    if (n <= 1) return 1;
    if (memo[n] != -1) return memo[n];
    return memo[n] = climbStairs(n - 1, memo) + climbStairs(n - 2, memo);
}

int main() {
    int n = 5;
    vector<int> memo(n + 1, -1);
    cout << "Ways to climb " << n << " stairs: " << climbStairs(n, memo) << "\\n";
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int climbStairs(int n, int[] memo) {
        if (n <= 1) return 1;
        if (memo[n] != -1) return memo[n];
        return memo[n] = climbStairs(n - 1, memo) + climbStairs(n - 2, memo);
    }

    public static void main(String[] args) {
        int n = 5;
        int[] memo = new int[n + 1];
        Arrays.fill(memo, -1);
        System.out.println("Ways to climb " + n + " stairs: " + climbStairs(n, memo));
    }
}`,
          python: `def climb_stairs(n, memo=None):
    if memo is None:
        memo = {}
    if n <= 1:
        return 1
    if n not in memo:
        memo[n] = climb_stairs(n - 1, memo) + climb_stairs(n - 2, memo)
    return memo[n]


if __name__ == "__main__":
    n = 5
    print(f"Ways to climb {n} stairs: {climb_stairs(n)}")`,
        },
      },
      {
        id: 'rec-13',
        title: 'Print numbers from 1 to n without using loops.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Recurse down to n - 1 first and print n while unwinding the call stack. That prints numbers in ascending order from 1 to n without any loop.',
        sampleInput: 'n = 5',
        sampleOutput: '1 2 3 4 5',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

void printOneToN(int n) {
    if (n <= 0) return;
    printOneToN(n - 1);
    cout << n << " ";
}

int main() {
    int n = 5;
    printOneToN(n);
    cout << "\\n";
    return 0;
}`,
          java: `public class Main {
    static void printOneToN(int n) {
        if (n <= 0) return;
        printOneToN(n - 1);
        System.out.print(n + " ");
    }

    public static void main(String[] args) {
        int n = 5;
        printOneToN(n);
        System.out.println();
    }
}`,
          python: `def print_one_to_n(n):
    if n <= 0:
        return
    print_one_to_n(n - 1)
    print(n, end=" ")


if __name__ == "__main__":
    n = 5
    print_one_to_n(n)
    print()`,
        },
      },
      {
        id: 'rec-14',
        title: 'Find the sum of first n natural numbers using recursion.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Define sum(n) = n + sum(n - 1) with base case sum(0) = 0. Each call accumulates one integer until reaching zero.',
        sampleInput: 'n = 10',
        sampleOutput: '55',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int sumNatural(int n) {
    if (n <= 0) return 0;
    return n + sumNatural(n - 1);
}

int main() {
    int n = 10;
    cout << "Sum of first " << n << " natural numbers = " << sumNatural(n) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int sumNatural(int n) {
        if (n <= 0) return 0;
        return n + sumNatural(n - 1);
    }

    public static void main(String[] args) {
        int n = 10;
        System.out.println("Sum of first " + n + " natural numbers = " + sumNatural(n));
    }
}`,
          python: `def sum_natural(n):
    if n <= 0:
        return 0
    return n + sum_natural(n - 1)


if __name__ == "__main__":
    n = 10
    print(f"Sum of first {n} natural numbers = {sum_natural(n)}")`,
        },
      },
      {
        id: 'rec-15',
        title: 'Check if an array is sorted using recursion.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Base case: reaching the last index (or empty array) means sorted. Otherwise verify a[i] <= a[i + 1] and recurse on i + 1.',
        sampleInput: 'a[] = [1, 2, 3, 4, 5], b[] = [1, 3, 2, 4, 5]',
        sampleOutput: 'a sorted? true, b sorted? false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

bool isSortedRec(const vector<int>& a, int i = 0) {
    if (i >= (int)a.size() - 1) return true;
    if (a[i] > a[i + 1]) return false;
    return isSortedRec(a, i + 1);
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5};
    vector<int> b = {1, 3, 2, 4, 5};
    cout << "a sorted? " << (isSortedRec(a) ? "true" : "false") << "\\n";
    cout << "b sorted? " << (isSortedRec(b) ? "true" : "false") << "\\n";
    return 0;
}`,
          java: `public class Main {
    static boolean isSortedRec(int[] a, int i) {
        if (i >= a.length - 1) return true;
        if (a[i] > a[i + 1]) return false;
        return isSortedRec(a, i + 1);
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3, 4, 5};
        int[] b = {1, 3, 2, 4, 5};
        System.out.println("a sorted? " + isSortedRec(a, 0));
        System.out.println("b sorted? " + isSortedRec(b, 0));
    }
}`,
          python: `def is_sorted_rec(a, i=0):
    if i >= len(a) - 1:
        return True
    if a[i] > a[i + 1]:
        return False
    return is_sorted_rec(a, i + 1)


if __name__ == "__main__":
    a = [1, 2, 3, 4, 5]
    b = [1, 3, 2, 4, 5]
    print(f"a sorted? {is_sorted_rec(a)}")
    print(f"b sorted? {is_sorted_rec(b)}")`,
        },
      },
      {
        id: 'rec-16',
        title: 'Binary search using recursion.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Compare the middle element to the target; return mid if equal, otherwise recurse into either the left half [l, mid - 1] or the right half [mid + 1, r]. Stop and return -1 when l > r.',
        sampleInput: 'a[] = [1, 3, 5, 7, 9, 11], target = 7',
        sampleOutput: '3',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(log n) call stack',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int binarySearchRec(const vector<int>& a, int target, int l, int r) {
    if (l > r) return -1;
    int mid = l + (r - l) / 2;
    if (a[mid] == target) return mid;
    if (a[mid] < target) return binarySearchRec(a, target, mid + 1, r);
    return binarySearchRec(a, target, l, mid - 1);
}

int main() {
    vector<int> a = {1, 3, 5, 7, 9, 11};
    int target = 7;
    int idx = binarySearchRec(a, target, 0, (int)a.size() - 1);
    cout << "Index of " << target << ": " << idx << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int binarySearchRec(int[] a, int target, int l, int r) {
        if (l > r) return -1;
        int mid = l + (r - l) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) return binarySearchRec(a, target, mid + 1, r);
        return binarySearchRec(a, target, l, mid - 1);
    }

    public static void main(String[] args) {
        int[] a = {1, 3, 5, 7, 9, 11};
        int target = 7;
        int idx = binarySearchRec(a, target, 0, a.length - 1);
        System.out.println("Index of " + target + ": " + idx);
    }
}`,
          python: `def binary_search_rec(a, target, l, r):
    if l > r:
        return -1
    mid = l + (r - l) // 2
    if a[mid] == target:
        return mid
    if a[mid] < target:
        return binary_search_rec(a, target, mid + 1, r)
    return binary_search_rec(a, target, l, mid - 1)


if __name__ == "__main__":
    a = [1, 3, 5, 7, 9, 11]
    target = 7
    idx = binary_search_rec(a, target, 0, len(a) - 1)
    print(f"Index of {target}: {idx}")`,
        },
      },
      {
        id: 'rec-17',
        title: 'Merge sort using recursion.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Divide the array into two halves, recursively sort each half, and merge the two sorted halves in linear time. Merge sort is stable and guarantees O(n log n) performance in all cases.',
        sampleInput: 'a[] = [38, 27, 43, 3, 9, 82, 10]',
        sampleOutput: '[3, 9, 10, 27, 38, 43, 82]',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

void mergeRanges(vector<int>& a, int l, int m, int r) {
    vector<int> temp;
    int i = l, j = m + 1;
    while (i <= m && j <= r)
        temp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
    while (i <= m) temp.push_back(a[i++]);
    while (j <= r) temp.push_back(a[j++]);
    for (int k = 0; k < (int)temp.size(); k++) a[l + k] = temp[k];
}

void mergeSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    mergeRanges(a, l, m, r);
}

int main() {
    vector<int> a = {38, 27, 43, 3, 9, 82, 10};
    mergeSort(a, 0, (int)a.size() - 1);
    for (int i = 0; i < (int)a.size(); i++) {
        cout << a[i] << (i + 1 < (int)a.size() ? " " : "\\n");
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void mergeRanges(int[] a, int l, int m, int r) {
        int[] temp = new int[r - l + 1];
        int i = l, j = m + 1, k = 0;
        while (i <= m && j <= r)
            temp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
        while (i <= m) temp[k++] = a[i++];
        while (j <= r) temp[k++] = a[j++];
        System.arraycopy(temp, 0, a, l, temp.length);
    }

    static void mergeSort(int[] a, int l, int r) {
        if (l >= r) return;
        int m = l + (r - l) / 2;
        mergeSort(a, l, m);
        mergeSort(a, m + 1, r);
        mergeRanges(a, l, m, r);
    }

    public static void main(String[] args) {
        int[] a = {38, 27, 43, 3, 9, 82, 10};
        mergeSort(a, 0, a.length - 1);
        System.out.println(Arrays.toString(a));
    }
}`,
          python: `def merge_sort(a):
    if len(a) <= 1:
        return a
    m = len(a) // 2
    left = merge_sort(a[:m])
    right = merge_sort(a[m:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged


if __name__ == "__main__":
    a = [38, 27, 43, 3, 9, 82, 10]
    print(merge_sort(a))`,
        },
      },
      {
        id: 'rec-18',
        title: 'Quick sort using recursion.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Partition the range around a pivot so elements <= pivot sit to its left and larger elements to its right, then recursively sort both sides in-place. Average runtime is O(n log n); worst case is O(n²) with unbalanced pivots.',
        sampleInput: 'a[] = [10, 7, 8, 9, 1, 5]',
        sampleOutput: '[1, 5, 7, 8, 9, 10]',
        timeComplexity: 'O(n log n) avg / O(n²) worst',
        spaceComplexity: 'O(log n) avg stack',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int partitionLomuto(vector<int>& a, int l, int r) {
    int pivot = a[r], i = l;
    for (int j = l; j < r; j++) {
        if (a[j] <= pivot) swap(a[i++], a[j]);
    }
    swap(a[i], a[r]);
    return i;
}

void quickSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int p = partitionLomuto(a, l, r);
    quickSort(a, l, p - 1);
    quickSort(a, p + 1, r);
}

int main() {
    vector<int> a = {10, 7, 8, 9, 1, 5};
    quickSort(a, 0, (int)a.size() - 1);
    for (int i = 0; i < (int)a.size(); i++) {
        cout << a[i] << (i + 1 < (int)a.size() ? " " : "\\n");
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int partitionLomuto(int[] a, int l, int r) {
        int pivot = a[r], i = l;
        for (int j = l; j < r; j++) {
            if (a[j] <= pivot) {
                int t = a[i]; a[i++] = a[j]; a[j] = t;
            }
        }
        int t = a[i]; a[i] = a[r]; a[r] = t;
        return i;
    }

    static void quickSort(int[] a, int l, int r) {
        if (l >= r) return;
        int p = partitionLomuto(a, l, r);
        quickSort(a, l, p - 1);
        quickSort(a, p + 1, r);
    }

    public static void main(String[] args) {
        int[] a = {10, 7, 8, 9, 1, 5};
        quickSort(a, 0, a.length - 1);
        System.out.println(Arrays.toString(a));
    }
}`,
          python: `def quick_sort(a, l, r):
    if l >= r:
        return
    pivot, i = a[r], l
    for j in range(l, r):
        if a[j] <= pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[r] = a[r], a[i]
    quick_sort(a, l, i - 1)
    quick_sort(a, i + 1, r)


if __name__ == "__main__":
    a = [10, 7, 8, 9, 1, 5]
    quick_sort(a, 0, len(a) - 1)
    print(a)`,
        },
      },
      {
        id: 'rec-19',
        title: 'Find the maximum element in an array using recursion.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'When at the last index, return that element as the base case. Otherwise return the maximum of the current element and the recursive maximum of the remaining suffix.',
        sampleInput: 'a[] = [3, 17, 9, 25, 4]',
        sampleOutput: '25',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int findMaxRec(const vector<int>& a, int i = 0) {
    if (i == (int)a.size() - 1) return a[i];
    return max(a[i], findMaxRec(a, i + 1));
}

int main() {
    vector<int> a = {3, 17, 9, 25, 4};
    cout << "Max element: " << findMaxRec(a) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int findMaxRec(int[] a, int i) {
        if (i == a.length - 1) return a[i];
        return Math.max(a[i], findMaxRec(a, i + 1));
    }

    public static void main(String[] args) {
        int[] a = {3, 17, 9, 25, 4};
        System.out.println("Max element: " + findMaxRec(a, 0));
    }
}`,
          python: `def find_max_rec(a, i=0):
    if i == len(a) - 1:
        return a[i]
    return max(a[i], find_max_rec(a, i + 1))


if __name__ == "__main__":
    a = [3, 17, 9, 25, 4]
    print(f"Max element: {find_max_rec(a)}")`,
        },
      },
      {
        id: 'rec-20',
        title: 'Print all permutations of a string using recursion.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Choose each remaining character in turn by swapping it into position idx, recurse for idx + 1, and backtrack by swapping back. Print each completed arrangement when idx reaches the end.',
        sampleInput: 's = "ABC"',
        sampleOutput: 'ABC, ACB, BAC, BCA, CBA, CAB',
        timeComplexity: 'O(n · n!)',
        spaceComplexity: 'O(n) call stack',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <utility>
using namespace std;

void printPermutations(string& s, int idx = 0) {
    if (idx == (int)s.size()) {
        cout << s << "\\n";
        return;
    }
    for (int i = idx; i < (int)s.size(); i++) {
        swap(s[idx], s[i]);
        printPermutations(s, idx + 1);
        swap(s[idx], s[i]);
    }
}

int main() {
    string s = "ABC";
    printPermutations(s);
    return 0;
}`,
          java: `public class Main {
    static void printPermutations(char[] ch, int idx) {
        if (idx == ch.length) {
            System.out.println(new String(ch));
            return;
        }
        for (int i = idx; i < ch.length; i++) {
            char t = ch[idx]; ch[idx] = ch[i]; ch[i] = t;
            printPermutations(ch, idx + 1);
            t = ch[idx]; ch[idx] = ch[i]; ch[i] = t;
        }
    }

    public static void main(String[] args) {
        char[] ch = "ABC".toCharArray();
        printPermutations(ch, 0);
    }
}`,
          python: `def print_permutations(chars, idx=0):
    if idx == len(chars):
        print("".join(chars))
        return
    for i in range(idx, len(chars)):
        chars[idx], chars[i] = chars[i], chars[idx]
        print_permutations(chars, idx + 1)
        chars[idx], chars[i] = chars[i], chars[idx]


if __name__ == "__main__":
    print_permutations(list("ABC"))`,
        },
      },
    ],
  },
];
