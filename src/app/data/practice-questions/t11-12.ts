import { PracticeTopicGroup } from './types';

export const TOPICS_11_12: PracticeTopicGroup[] = [
  {
    id: 'bit-manipulation',
    order: 11,
    title: 'Bit Manipulation',
    icon: '&|',
    description: 'Bitwise tricks, XOR invariants, set bits, and bitmask subsets.',
    questions: [
      {
        id: 'bit-1',
        title: 'Check if a number is even or odd using bitwise operators.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'The least significant bit (LSB) is 0 for even integers and 1 for odd integers. Masking with (n & 1) checks the LSB directly without division or modulo.',
        sampleInput: 'a = 4, b = 7',
        sampleOutput: '4 is even: true\n7 is even: false',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

bool isEven(int n) {
    return (n & 1) == 0;
}

int main() {
    int a = 4, b = 7;
    cout << a << " is even: " << (isEven(a) ? "true" : "false") << "\\n";
    cout << b << " is even: " << (isEven(b) ? "true" : "false") << "\\n";
    return 0;
}`,
          java: `public class Main {
    static boolean isEven(int n) {
        return (n & 1) == 0;
    }

    public static void main(String[] args) {
        int a = 4, b = 7;
        System.out.println(a + " is even: " + isEven(a));
        System.out.println(b + " is even: " + isEven(b));
    }
}`,
          python: `def is_even(n):
    return (n & 1) == 0


if __name__ == "__main__":
    a, b = 4, 7
    print(f"{a} is even: {is_even(a)}")
    print(f"{b} is even: {is_even(b)}")`,
        },
      },
      {
        id: 'bit-2',
        title: 'Count the number of set bits in an integer.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          "Use Brian Kernighan's algorithm: the expression n & (n - 1) clears the lowest set bit. Repeat until n becomes 0; the iteration count equals the number of 1-bits.",
        sampleInput: 'n = 29 (binary: 11101)',
        sampleOutput: 'Set bits in 29: 4',
        timeComplexity: 'O(k) where k is set bits',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int countSetBits(unsigned int n) {
    int count = 0;
    while (n != 0) {
        n &= (n - 1);
        count++;
    }
    return count;
}

int main() {
    unsigned int n = 29; // binary: 11101
    cout << "Set bits in " << n << ": " << countSetBits(n) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int countSetBits(int n) {
        int count = 0;
        while (n != 0) {
            n &= (n - 1);
            count++;
        }
        return count;
    }

    public static void main(String[] args) {
        int n = 29; // binary: 11101
        System.out.println("Set bits in " + n + ": " + countSetBits(n));
    }
}`,
          python: `def count_set_bits(n):
    count = 0
    n &= 0xFFFFFFFF  # treat as 32-bit unsigned
    while n:
        n &= n - 1
        count += 1
    return count


if __name__ == "__main__":
    n = 29  # binary: 11101
    print(f"Set bits in {n}: {count_set_bits(n)}")`,
        },
      },
      {
        id: 'bit-3',
        title: 'Check if a number is a power of two.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'A positive power of two has exactly one set bit. Therefore n > 0 and (n & (n - 1)) == 0 holds if and only if n is a power of two.',
        sampleInput: 'n = 16, 18, 0',
        sampleOutput: '16: true\n18: false\n0: false',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}

int main() {
    cout << "16: " << (isPowerOfTwo(16) ? "true" : "false") << "\\n";
    cout << "18: " << (isPowerOfTwo(18) ? "true" : "false") << "\\n";
    cout << "0: " << (isPowerOfTwo(0) ? "true" : "false") << "\\n";
    return 0;
}`,
          java: `public class Main {
    static boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }

    public static void main(String[] args) {
        System.out.println("16: " + isPowerOfTwo(16));
        System.out.println("18: " + isPowerOfTwo(18));
        System.out.println("0: " + isPowerOfTwo(0));
    }
}`,
          python: `def is_power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0


if __name__ == "__main__":
    for val in (16, 18, 0):
        print(f"{val}: {is_power_of_two(val)}")`,
        },
      },
      {
        id: 'bit-4',
        title: 'Find the single non-repeating element in an array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Because a ^ a = 0 and a ^ 0 = a, XORing every element cancels all paired duplicates and leaves only the unique element.',
        sampleInput: 'nums = [4, 1, 2, 1, 2]',
        sampleOutput: 'Single element: 4',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int singleNumber(const vector<int>& nums) {
    int res = 0;
    for (int x : nums) res ^= x;
    return res;
}

int main() {
    vector<int> nums = {4, 1, 2, 1, 2};
    cout << "Single element: " << singleNumber(nums) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int singleNumber(int[] nums) {
        int res = 0;
        for (int x : nums) res ^= x;
        return res;
    }

    public static void main(String[] args) {
        int[] nums = {4, 1, 2, 1, 2};
        System.out.println("Single element: " + singleNumber(nums));
    }
}`,
          python: `def single_number(nums):
    res = 0
    for x in nums:
        res ^= x
    return res


if __name__ == "__main__":
    nums = [4, 1, 2, 1, 2]
    print("Single element:", single_number(nums))`,
        },
      },
      {
        id: 'bit-5',
        title: 'Swap two numbers without using a temporary variable.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Three consecutive XOR operations swap two distinct variables using no extra storage. Guard against aliasing (a and b referring to the same memory location), which would zero it out.',
        sampleInput: 'a = 5, b = 9',
        sampleOutput: 'Before: a=5, b=9\nAfter:  a=9, b=5',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

void swapXor(int& a, int& b) {
    if (&a == &b) return;
    a ^= b;
    b ^= a;
    a ^= b;
}

int main() {
    int a = 5, b = 9;
    cout << "Before: a=" << a << ", b=" << b << "\\n";
    swapXor(a, b);
    cout << "After:  a=" << a << ", b=" << b << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int[] swapXor(int a, int b) {
        a ^= b;
        b ^= a;
        a ^= b;
        return new int[]{a, b};
    }

    public static void main(String[] args) {
        int a = 5, b = 9;
        System.out.println("Before: a=" + a + ", b=" + b);
        int[] swapped = swapXor(a, b);
        System.out.println("After:  a=" + swapped[0] + ", b=" + swapped[1]);
    }
}`,
          python: `def swap_xor(a, b):
    a ^= b
    b ^= a
    a ^= b
    return a, b


if __name__ == "__main__":
    a, b = 5, 9
    print(f"Before: a={a}, b={b}")
    a, b = swap_xor(a, b)
    print(f"After:  a={a}, b={b}")`,
        },
      },
      {
        id: 'bit-6',
        title: 'Find the two non-repeating elements in an array.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'XORing all elements yields x = a ^ b. Isolate any set bit in x (the lowest set bit x & -x), which separates a and b into two buckets; XORing each bucket independently recovers both numbers.',
        sampleInput: 'nums = [1, 2, 1, 3, 2, 5]',
        sampleOutput: 'Two single elements: 3, 5',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

pair<int, int> twoSingleNumbers(const vector<int>& nums) {
    unsigned int xorAll = 0;
    for (int x : nums) xorAll ^= static_cast<unsigned int>(x);

    unsigned int diff = xorAll & (~xorAll + 1);
    int a = 0, b = 0;
    for (int x : nums) {
        if (static_cast<unsigned int>(x) & diff) a ^= x;
        else b ^= x;
    }
    return {a, b};
}

int main() {
    vector<int> nums = {1, 2, 1, 3, 2, 5};
    auto [a, b] = twoSingleNumbers(nums);
    cout << "Two single elements: " << a << ", " << b << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int[] twoSingleNumbers(int[] nums) {
        int xorAll = 0;
        for (int x : nums) xorAll ^= x;

        int diff = xorAll & -xorAll;
        int a = 0, b = 0;
        for (int x : nums) {
            if ((x & diff) != 0) a ^= x;
            else b ^= x;
        }
        return new int[]{a, b};
    }

    public static void main(String[] args) {
        int[] nums = {1, 2, 1, 3, 2, 5};
        int[] res = twoSingleNumbers(nums);
        System.out.println("Two single elements: " + res[0] + ", " + res[1]);
    }
}`,
          python: `def two_single_numbers(nums):
    xor_all = 0
    for x in nums:
        xor_all ^= x

    diff = xor_all & -xor_all
    a = b = 0
    for x in nums:
        if x & diff:
            a ^= x
        else:
            b ^= x
    return a, b


if __name__ == "__main__":
    nums = [1, 2, 1, 3, 2, 5]
    a, b = two_single_numbers(nums)
    print(f"Two single elements: {a}, {b}")`,
        },
      },
      {
        id: 'bit-7',
        title: 'Reverse the bits of a number.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Loop 32 times: shift the result left by 1, copy the least significant bit of n into it, and unsigned-shift n right by 1.',
        sampleInput: 'n = 43261596',
        sampleOutput: 'Input:    43261596\nReversed: 964176192',
        timeComplexity: 'O(1) for 32-bit int',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <cstdint>
#include <iostream>
using namespace std;

uint32_t reverseBits(uint32_t n) {
    uint32_t res = 0;
    for (int i = 0; i < 32; ++i) {
        res = (res << 1) | (n & 1u);
        n >>= 1;
    }
    return res;
}

int main() {
    uint32_t n = 43261596u;
    cout << "Input:    " << n << "\\n";
    cout << "Reversed: " << reverseBits(n) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int reverseBits(int n) {
        int res = 0;
        for (int i = 0; i < 32; i++) {
            res = (res << 1) | (n & 1);
            n >>>= 1;
        }
        return res;
    }

    public static void main(String[] args) {
        int n = 43261596;
        System.out.println("Input:    " + n);
        System.out.println("Reversed: " + reverseBits(n));
    }
}`,
          python: `def reverse_bits(n):
    res = 0
    for _ in range(32):
        res = (res << 1) | (n & 1)
        n >>= 1
    return res


if __name__ == "__main__":
    n = 43261596
    print("Input:   ", n)
    print("Reversed:", reverse_bits(n))`,
        },
      },
      {
        id: 'bit-8',
        title: 'Find the XOR of all elements from 1 to n.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'The prefix XOR from 1 to n repeats every 4 values: n (mod 0), 1 (mod 1), n + 1 (mod 2), and 0 (mod 3). Checking n % 4 gives the exact answer in constant time.',
        sampleInput: 'n = 6',
        sampleOutput: 'XOR(1..6) = 7',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

long long xorFrom1ToN(long long n) {
    switch (n % 4) {
        case 0: return n;
        case 1: return 1;
        case 2: return n + 1;
        default: return 0;
    }
}

int main() {
    long long n = 6;
    cout << "XOR(1.." << n << ") = " << xorFrom1ToN(n) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static long xorFrom1ToN(long n) {
        switch ((int) (n % 4)) {
            case 0: return n;
            case 1: return 1;
            case 2: return n + 1;
            default: return 0;
        }
    }

    public static void main(String[] args) {
        long n = 6;
        System.out.println("XOR(1.." + n + ") = " + xorFrom1ToN(n));
    }
}`,
          python: `def xor_from_1_to_n(n):
    rem = n % 4
    if rem == 0:
        return n
    if rem == 1:
        return 1
    if rem == 2:
        return n + 1
    return 0


if __name__ == "__main__":
    n = 6
    print(f"XOR(1..{n}) = {xor_from_1_to_n(n)}")`,
        },
      },
      {
        id: 'bit-9',
        title: 'Check if two numbers have opposite signs using bitwise operators.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          "In two's complement representation, the sign bit is 1 for negative numbers and 0 for non-negative numbers. XORing a and b sets the sign bit (making the result negative) if and only if their signs differ.",
        sampleInput: '(-5, 3) and (5, 3)',
        sampleOutput: '(-5, 3): true\n(5, 3):  false',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

bool haveOppositeSigns(int a, int b) {
    return (a ^ b) < 0;
}

int main() {
    cout << "(-5, 3): " << (haveOppositeSigns(-5, 3) ? "true" : "false") << "\\n";
    cout << "(5, 3):  " << (haveOppositeSigns(5, 3) ? "true" : "false") << "\\n";
    return 0;
}`,
          java: `public class Main {
    static boolean haveOppositeSigns(int a, int b) {
        return (a ^ b) < 0;
    }

    public static void main(String[] args) {
        System.out.println("(-5, 3): " + haveOppositeSigns(-5, 3));
        System.out.println("(5, 3):  " + haveOppositeSigns(5, 3));
    }
}`,
          python: `def have_opposite_signs(a, b):
    return (a ^ b) < 0


if __name__ == "__main__":
    print("(-5, 3):", have_opposite_signs(-5, 3))
    print("(5, 3): ", have_opposite_signs(5, 3))`,
        },
      },
      {
        id: 'bit-10',
        title: 'Set, clear, and toggle the kth bit of a number.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Build a 0-indexed mask (1 << k). Use OR to set the bit to 1, AND with the inverted mask to clear it to 0, and XOR to flip its current value.',
        sampleInput: 'n = 10 (binary: 1010); setBit(10, 0), clearBit(10, 1), toggleBit(10, 2)',
        sampleOutput: 'setBit(10, 0)    = 11\nclearBit(10, 1)  = 8\ntoggleBit(10, 2) = 14',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int setBit(int n, int k)    { return n | (1 << k); }
int clearBit(int n, int k)  { return n & ~(1 << k); }
int toggleBit(int n, int k) { return n ^ (1 << k); }

int main() {
    int n = 10; // binary: 1010
    cout << "setBit(10, 0)    = " << setBit(n, 0) << "\\n";
    cout << "clearBit(10, 1)  = " << clearBit(n, 1) << "\\n";
    cout << "toggleBit(10, 2) = " << toggleBit(n, 2) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int setBit(int n, int k)    { return n | (1 << k); }
    static int clearBit(int n, int k)  { return n & ~(1 << k); }
    static int toggleBit(int n, int k) { return n ^ (1 << k); }

    public static void main(String[] args) {
        int n = 10; // binary: 1010
        System.out.println("setBit(10, 0)    = " + setBit(n, 0));
        System.out.println("clearBit(10, 1)  = " + clearBit(n, 1));
        System.out.println("toggleBit(10, 2) = " + toggleBit(n, 2));
    }
}`,
          python: `def set_bit(n, k):
    return n | (1 << k)


def clear_bit(n, k):
    return n & ~(1 << k)


def toggle_bit(n, k):
    return n ^ (1 << k)


if __name__ == "__main__":
    n = 10  # binary: 1010
    print("set_bit(10, 0)    =", set_bit(n, 0))
    print("clear_bit(10, 1)  =", clear_bit(n, 1))
    print("toggle_bit(10, 2) =", toggle_bit(n, 2))`,
        },
      },
      {
        id: 'bit-11',
        title: 'Find the position of the only set bit.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'First verify that n is a power of two so it has exactly one set bit; otherwise return -1. Then count right shifts until n reaches 1 to obtain its 1-based bit position.',
        sampleInput: 'n = 16, 12',
        sampleOutput: 'pos(16) = 5\npos(12) = -1',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int findOnlySetBitPos(int n) {
    if (n <= 0 || (n & (n - 1)) != 0) return -1;
    int pos = 1;
    while ((n & 1) == 0) {
        n >>= 1;
        pos++;
    }
    return pos;
}

int main() {
    cout << "pos(16) = " << findOnlySetBitPos(16) << "\\n";
    cout << "pos(12) = " << findOnlySetBitPos(12) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int findOnlySetBitPos(int n) {
        if (n <= 0 || (n & (n - 1)) != 0) return -1;
        int pos = 1;
        while ((n & 1) == 0) {
            n >>= 1;
            pos++;
        }
        return pos;
    }

    public static void main(String[] args) {
        System.out.println("pos(16) = " + findOnlySetBitPos(16));
        System.out.println("pos(12) = " + findOnlySetBitPos(12));
    }
}`,
          python: `def find_only_set_bit_pos(n):
    if n <= 0 or (n & (n - 1)) != 0:
        return -1
    pos = 1
    while (n & 1) == 0:
        n >>= 1
        pos += 1
    return pos


if __name__ == "__main__":
    print("pos(16) =", find_only_set_bit_pos(16))
    print("pos(12) =", find_only_set_bit_pos(12))`,
        },
      },
      {
        id: 'bit-12',
        title: 'Count the number of bits to be flipped to convert A to B.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'XORing A and B sets a bit wherever the two numbers differ. Counting the set bits in A ^ B gives the exact Hamming distance (flips required).',
        sampleInput: 'a = 10, b = 20',
        sampleOutput: 'Flips from 10 to 20: 4',
        timeComplexity: 'O(k) where k is flipped bits',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int countBitFlips(unsigned int a, unsigned int b) {
    unsigned int diff = a ^ b;
    int count = 0;
    while (diff != 0) {
        diff &= (diff - 1);
        count++;
    }
    return count;
}

int main() {
    unsigned int a = 10, b = 20;
    cout << "Flips from " << a << " to " << b << ": " << countBitFlips(a, b) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int countBitFlips(int a, int b) {
        int diff = a ^ b;
        int count = 0;
        while (diff != 0) {
            diff &= (diff - 1);
            count++;
        }
        return count;
    }

    public static void main(String[] args) {
        int a = 10, b = 20;
        System.out.println("Flips from " + a + " to " + b + ": " + countBitFlips(a, b));
    }
}`,
          python: `def count_bit_flips(a, b):
    diff = (a ^ b) & 0xFFFFFFFF
    count = 0
    while diff:
        diff &= diff - 1
        count += 1
    return count


if __name__ == "__main__":
    a, b = 10, 20
    print(f"Flips from {a} to {b}: {count_bit_flips(a, b)}")`,
        },
      },
      {
        id: 'bit-13',
        title: 'Generate all subsets of a set using bit manipulation.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'An n-element set has 2^n subsets. Iterate mask from 0 to (1 << n) - 1; bit i being set means element i is included in the current subset.',
        sampleInput: 'nums = [1, 2, 3]',
        sampleOutput: '[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]',
        timeComplexity: 'O(n * 2^n)',
        spaceComplexity: 'O(n * 2^n)',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

vector<vector<int>> subsetsBitmask(const vector<int>& nums) {
    int n = nums.size();
    int total = 1 << n;
    vector<vector<int>> res;
    res.reserve(total);

    for (int mask = 0; mask < total; ++mask) {
        vector<int> cur;
        for (int i = 0; i < n; ++i) {
            if (mask & (1 << i)) cur.push_back(nums[i]);
        }
        res.push_back(move(cur));
    }
    return res;
}

int main() {
    vector<int> nums = {1, 2, 3};
    auto subsets = subsetsBitmask(nums);
    for (const auto& s : subsets) {
        cout << "[";
        for (size_t i = 0; i < s.size(); ++i) {
            cout << s[i] << (i + 1 < s.size() ? ", " : "");
        }
        cout << "]\\n";
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static List<List<Integer>> subsetsBitmask(int[] nums) {
        int n = nums.length;
        int total = 1 << n;
        List<List<Integer>> res = new ArrayList<>(total);

        for (int mask = 0; mask < total; mask++) {
            List<Integer> cur = new ArrayList<>();
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) != 0) cur.add(nums[i]);
            }
            res.add(cur);
        }
        return res;
    }

    public static void main(String[] args) {
        int[] nums = {1, 2, 3};
        System.out.println(subsetsBitmask(nums));
    }
}`,
          python: `def subsets_bitmask(nums):
    n = len(nums)
    res = []
    for mask in range(1 << n):
        cur = [nums[i] for i in range(n) if mask & (1 << i)]
        res.append(cur)
    return res


if __name__ == "__main__":
    nums = [1, 2, 3]
    print(subsets_bitmask(nums))`,
        },
      },
      {
        id: 'bit-14',
        title: 'Find the missing number using XOR.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Given n distinct numbers from [0, n], XOR all indices 0..n together with all array values. Every present number cancels with its matching index, leaving the missing number without risk of sum overflow.',
        sampleInput: 'nums = [3, 0, 1]',
        sampleOutput: 'Missing number: 2',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int missingNumber(const vector<int>& nums) {
    int n = nums.size();
    int res = n;
    for (int i = 0; i < n; ++i) {
        res ^= i ^ nums[i];
    }
    return res;
}

int main() {
    vector<int> nums = {3, 0, 1};
    cout << "Missing number: " << missingNumber(nums) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int missingNumber(int[] nums) {
        int n = nums.length;
        int res = n;
        for (int i = 0; i < n; i++) {
            res ^= i ^ nums[i];
        }
        return res;
    }

    public static void main(String[] args) {
        int[] nums = {3, 0, 1};
        System.out.println("Missing number: " + missingNumber(nums));
    }
}`,
          python: `def missing_number(nums):
    n = len(nums)
    res = n
    for i, val in enumerate(nums):
        res ^= i ^ val
    return res


if __name__ == "__main__":
    nums = [3, 0, 1]
    print("Missing number:", missing_number(nums))`,
        },
      },
      {
        id: 'bit-15',
        title: 'Check if a number is a palindrome in binary representation.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Reverse only the significant bits of the non-negative integer (without leading zeros) by shifting bits out until the copy hits 0, then compare the reversed value with the original.',
        sampleInput: 'n = 9 (1001), 10 (1010)',
        sampleOutput: '9 (1001):  true\n10 (1010): false',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

bool isBinaryPalindrome(unsigned int n) {
    unsigned int orig = n, rev = 0;
    while (n > 0) {
        rev = (rev << 1) | (n & 1u);
        n >>= 1;
    }
    return rev == orig;
}

int main() {
    cout << "9 (1001):  " << (isBinaryPalindrome(9) ? "true" : "false") << "\\n";
    cout << "10 (1010): " << (isBinaryPalindrome(10) ? "true" : "false") << "\\n";
    return 0;
}`,
          java: `public class Main {
    static boolean isBinaryPalindrome(int n) {
        if (n < 0) return false;
        int orig = n, rev = 0;
        while (n > 0) {
            rev = (rev << 1) | (n & 1);
            n >>>= 1;
        }
        return rev == orig;
    }

    public static void main(String[] args) {
        System.out.println("9 (1001):  " + isBinaryPalindrome(9));
        System.out.println("10 (1010): " + isBinaryPalindrome(10));
    }
}`,
          python: `def is_binary_palindrome(n):
    if n < 0:
        return False
    orig, rev = n, 0
    while n > 0:
        rev = (rev << 1) | (n & 1)
        n >>= 1
    return rev == orig


if __name__ == "__main__":
    print("9 (1001): ", is_binary_palindrome(9))
    print("10 (1010):", is_binary_palindrome(10))`,
        },
      },
    ],
  },
  {
    id: 'math-basics',
    order: 12,
    title: 'Math Basics',
    icon: 'π',
    description: 'Primes, Sieve, GCD/LCM, combinatorics, and modular arithmetic.',
    questions: [
      {
        id: 'math-1',
        title: 'Check if a number is prime.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Eliminate numbers <= 1, handle 2 and 3, skip multiples of 2 and 3, then test divisors of the form 6k ± 1 up to sqrt(n). If none divide n, it is prime.',
        sampleInput: 'n = 29, 25',
        sampleOutput: '29 is prime: true\n25 is prime: false',
        timeComplexity: 'O(sqrt(n))',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

bool isPrime(long long n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;

    for (long long i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}

int main() {
    cout << "29 is prime: " << (isPrime(29) ? "true" : "false") << "\\n";
    cout << "25 is prime: " << (isPrime(25) ? "true" : "false") << "\\n";
    return 0;
}`,
          java: `public class Main {
    static boolean isPrime(long n) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;

        for (long i = 5; i * i <= n; i += 6) {
            if (n % i == 0 || n % (i + 2) == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println("29 is prime: " + isPrime(29));
        System.out.println("25 is prime: " + isPrime(25));
    }
}`,
          python: `def is_prime(n):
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


if __name__ == "__main__":
    print("29 is prime:", is_prime(29))
    print("25 is prime:", is_prime(25))`,
        },
      },
      {
        id: 'math-2',
        title: 'Find all prime numbers up to n (Sieve of Eratosthenes).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Maintain a boolean table marking candidates as prime. For each prime p up to sqrt(n), mark all multiples starting from p * p as composite; remaining true entries are all primes <= n.',
        sampleInput: 'n = 30',
        sampleOutput: 'Primes up to 30: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]',
        timeComplexity: 'O(n log log n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> sieveOfEratosthenes(int n) {
    if (n < 2) return {};
    vector<bool> prime(n + 1, true);
    prime[0] = prime[1] = false;

    for (int p = 2; p * p <= n; ++p) {
        if (prime[p]) {
            for (int m = p * p; m <= n; m += p) prime[m] = false;
        }
    }

    vector<int> res;
    for (int i = 2; i <= n; ++i) {
        if (prime[i]) res.push_back(i);
    }
    return res;
}

int main() {
    int n = 30;
    vector<int> primes = sieveOfEratosthenes(n);
    cout << "Primes up to " << n << ": ";
    for (int p : primes) cout << p << " ";
    cout << "\\n";
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static List<Integer> sieveOfEratosthenes(int n) {
        List<Integer> res = new ArrayList<>();
        if (n < 2) return res;
        boolean[] prime = new boolean[n + 1];
        Arrays.fill(prime, true);
        prime[0] = prime[1] = false;

        for (int p = 2; p * p <= n; p++) {
            if (prime[p]) {
                for (int m = p * p; m <= n; m += p) prime[m] = false;
            }
        }

        for (int i = 2; i <= n; i++) {
            if (prime[i]) res.add(i);
        }
        return res;
    }

    public static void main(String[] args) {
        int n = 30;
        System.out.println("Primes up to " + n + ": " + sieveOfEratosthenes(n));
    }
}`,
          python: `def sieve_of_eratosthenes(n):
    if n < 2:
        return []
    prime = [True] * (n + 1)
    prime[0] = prime[1] = False

    p = 2
    while p * p <= n:
        if prime[p]:
            for m in range(p * p, n + 1, p):
                prime[m] = False
        p += 1
    return [i for i in range(2, n + 1) if prime[i]]


if __name__ == "__main__":
    n = 30
    print(f"Primes up to {n}:", sieve_of_eratosthenes(n))`,
        },
      },
      {
        id: 'math-3',
        title: 'Find the GCD and LCM of two numbers.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Use the Euclidean algorithm repeatedly replacing (a, b) with (b, a % b) until b is 0 to obtain the GCD. Compute LCM as (a / gcd) * b to prevent intermediate overflow.',
        sampleInput: 'a = 12, b = 18',
        sampleOutput: 'GCD(12, 18) = 6\nLCM(12, 18) = 36',
        timeComplexity: 'O(log min(a, b))',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <cstdlib>
#include <iostream>
using namespace std;

long long gcd(long long a, long long b) {
    a = llabs(a); b = llabs(b);
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

long long lcm(long long a, long long b) {
    if (a == 0 || b == 0) return 0;
    return llabs(a / gcd(a, b) * b);
}

int main() {
    long long a = 12, b = 18;
    cout << "GCD(" << a << ", " << b << ") = " << gcd(a, b) << "\\n";
    cout << "LCM(" << a << ", " << b << ") = " << lcm(a, b) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static long gcd(long a, long b) {
        a = Math.abs(a); b = Math.abs(b);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    static long lcm(long a, long b) {
        if (a == 0 || b == 0) return 0;
        return Math.abs(a / gcd(a, b) * b);
    }

    public static void main(String[] args) {
        long a = 12, b = 18;
        System.out.println("GCD(" + a + ", " + b + ") = " + gcd(a, b));
        System.out.println("LCM(" + a + ", " + b + ") = " + lcm(a, b));
    }
}`,
          python: `def gcd(a, b):
    a, b = abs(a), abs(b)
    while b:
        a, b = b, a % b
    return a


def lcm(a, b):
    if a == 0 or b == 0:
        return 0
    return abs(a // gcd(a, b) * b)


if __name__ == "__main__":
    a, b = 12, 18
    print(f"GCD({a}, {b}) = {gcd(a, b)}")
    print(f"LCM({a}, {b}) = {lcm(a, b)}")`,
        },
      },
      {
        id: 'math-4',
        title: 'Check if a number is a palindrome.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Negative numbers and non-zero numbers ending in 0 cannot be palindromes. Reverse only the second half of the digits until x <= reversed, then compare x == reversed or x == reversed / 10.',
        sampleInput: 'x = 121, -121, 10',
        sampleOutput: '121:  true\n-121: false\n10:   false',
        timeComplexity: 'O(log10 n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

bool isPalindromeNumber(int x) {
    if (x < 0 || (x % 10 == 0 && x != 0)) return false;
    int rev = 0;
    while (x > rev) {
        rev = rev * 10 + x % 10;
        x /= 10;
    }
    return x == rev || x == rev / 10;
}

int main() {
    cout << "121:  " << (isPalindromeNumber(121) ? "true" : "false") << "\\n";
    cout << "-121: " << (isPalindromeNumber(-121) ? "true" : "false") << "\\n";
    cout << "10:   " << (isPalindromeNumber(10) ? "true" : "false") << "\\n";
    return 0;
}`,
          java: `public class Main {
    static boolean isPalindromeNumber(int x) {
        if (x < 0 || (x % 10 == 0 && x != 0)) return false;
        int rev = 0;
        while (x > rev) {
            rev = rev * 10 + x % 10;
            x /= 10;
        }
        return x == rev || x == rev / 10;
    }

    public static void main(String[] args) {
        System.out.println("121:  " + isPalindromeNumber(121));
        System.out.println("-121: " + isPalindromeNumber(-121));
        System.out.println("10:   " + isPalindromeNumber(10));
    }
}`,
          python: `def is_palindrome_number(x):
    if x < 0 or (x % 10 == 0 and x != 0):
        return False
    rev = 0
    while x > rev:
        rev = rev * 10 + x % 10
        x //= 10
    return x == rev or x == rev // 10


if __name__ == "__main__":
    print("121: ", is_palindrome_number(121))
    print("-121:", is_palindrome_number(-121))
    print("10:  ", is_palindrome_number(10))`,
        },
      },
      {
        id: 'math-5',
        title: 'Reverse an integer (handle overflow).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Pop digits one by one and push them onto the reversed result. Before multiplying by 10 and adding the next digit, check against the 32-bit signed integer limits and return 0 on overflow.',
        sampleInput: 'x = 123, -456, 1534236469',
        sampleOutput: '123        -> 321\n-456       -> -654\n1534236469 -> 0',
        timeComplexity: 'O(log10 n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <climits>
#include <iostream>
using namespace std;

int reverseInteger(int x) {
    int rev = 0;
    while (x != 0) {
        int digit = x % 10;
        x /= 10;
        if (rev > INT_MAX / 10 || (rev == INT_MAX / 10 && digit > 7)) return 0;
        if (rev < INT_MIN / 10 || (rev == INT_MIN / 10 && digit < -8)) return 0;
        rev = rev * 10 + digit;
    }
    return rev;
}

int main() {
    cout << "123        -> " << reverseInteger(123) << "\\n";
    cout << "-456       -> " << reverseInteger(-456) << "\\n";
    cout << "1534236469 -> " << reverseInteger(1534236469) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int reverseInteger(int x) {
        int rev = 0;
        while (x != 0) {
            int digit = x % 10;
            x /= 10;
            if (rev > Integer.MAX_VALUE / 10 ||
                (rev == Integer.MAX_VALUE / 10 && digit > 7)) return 0;
            if (rev < Integer.MIN_VALUE / 10 ||
                (rev == Integer.MIN_VALUE / 10 && digit < -8)) return 0;
            rev = rev * 10 + digit;
        }
        return rev;
    }

    public static void main(String[] args) {
        System.out.println("123        -> " + reverseInteger(123));
        System.out.println("-456       -> " + reverseInteger(-456));
        System.out.println("1534236469 -> " + reverseInteger(1534236469));
    }
}`,
          python: `def reverse_integer(x):
    sign = -1 if x < 0 else 1
    x = abs(x)
    rev = 0
    while x:
        rev = rev * 10 + x % 10
        x //= 10
    rev *= sign
    return rev if -(2**31) <= rev <= 2**31 - 1 else 0


if __name__ == "__main__":
    print("123        ->", reverse_integer(123))
    print("-456       ->", reverse_integer(-456))
    print("1534236469 ->", reverse_integer(1534236469))`,
        },
      },
      {
        id: 'math-6',
        title: 'Find the factorial of a large number.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Standard integer types overflow past 20!. Store decimal digits in reverse order inside an array and perform schoolbook multiplication for every factor from 2 to n, propagating carries.',
        sampleInput: 'n = 25',
        sampleOutput: '25! = 15511210043330985984000000',
        timeComplexity: 'O(n * d) where d is digits in n!',
        spaceComplexity: 'O(d)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

string largeFactorial(int n) {
    vector<int> digits = {1};
    for (int f = 2; f <= n; ++f) {
        int carry = 0;
        for (int& d : digits) {
            int prod = d * f + carry;
            d = prod % 10;
            carry = prod / 10;
        }
        while (carry > 0) {
            digits.push_back(carry % 10);
            carry /= 10;
        }
    }

    string res;
    res.reserve(digits.size());
    for (auto it = digits.rbegin(); it != digits.rend(); ++it) {
        res.push_back('0' + *it);
    }
    return res;
}

int main() {
    int n = 25;
    cout << n << "! = " << largeFactorial(n) << "\\n";
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static String largeFactorial(int n) {
        List<Integer> digits = new ArrayList<>();
        digits.add(1);

        for (int f = 2; f <= n; f++) {
            int carry = 0;
            for (int i = 0; i < digits.size(); i++) {
                int prod = digits.get(i) * f + carry;
                digits.set(i, prod % 10);
                carry = prod / 10;
            }
            while (carry > 0) {
                digits.add(carry % 10);
                carry /= 10;
            }
        }

        StringBuilder sb = new StringBuilder(digits.size());
        for (int i = digits.size() - 1; i >= 0; i--) {
            sb.append(digits.get(i));
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        int n = 25;
        System.out.println(n + "! = " + largeFactorial(n));
    }
}`,
          python: `def large_factorial(n):
    digits = [1]
    for f in range(2, n + 1):
        carry = 0
        for i in range(len(digits)):
            prod = digits[i] * f + carry
            digits[i] = prod % 10
            carry = prod // 10
        while carry:
            digits.append(carry % 10)
            carry //= 10
    return "".join(str(d) for d in reversed(digits))


if __name__ == "__main__":
    n = 25
    print(f"{n}! = {large_factorial(n)}")`,
        },
      },
      {
        id: 'math-7',
        title: 'Compute nCr (binomial coefficient).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Use symmetry nCr = nC(n - r) to pick the smaller r, then compute the multiplicative formula iteratively: result = result * (n - i) / (i + 1) to stay exact at every integer division step.',
        sampleInput: '(n, r) = (5, 2) and (10, 3)',
        sampleOutput: '5C2  = 10\n10C3 = 120',
        timeComplexity: 'O(min(r, n - r))',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
using namespace std;

long long nCr(int n, int r) {
    if (r < 0 || r > n) return 0;
    r = min(r, n - r);
    long long res = 1;
    for (int i = 0; i < r; ++i) {
        res = res * (n - i) / (i + 1);
    }
    return res;
}

int main() {
    cout << "5C2  = " << nCr(5, 2) << "\\n";
    cout << "10C3 = " << nCr(10, 3) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static long nCr(int n, int r) {
        if (r < 0 || r > n) return 0;
        r = Math.min(r, n - r);
        long res = 1;
        for (int i = 0; i < r; i++) {
            res = res * (n - i) / (i + 1);
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println("5C2  = " + nCr(5, 2));
        System.out.println("10C3 = " + nCr(10, 3));
    }
}`,
          python: `def n_choose_r(n, r):
    if r < 0 or r > n:
        return 0
    r = min(r, n - r)
    res = 1
    for i in range(r):
        res = res * (n - i) // (i + 1)
    return res


if __name__ == "__main__":
    print("5C2  =", n_choose_r(5, 2))
    print("10C3 =", n_choose_r(10, 3))`,
        },
      },
      {
        id: 'math-8',
        title: 'Find the number of trailing zeros in n!.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Each trailing zero comes from a factor pair (2, 5). Since factors of 2 always outnumber factors of 5, count multiples of 5, 25, 125, ... up to n by repeatedly dividing n by 5.',
        sampleInput: 'n = 25, 100',
        sampleOutput: 'Trailing zeros in 25!:  6\nTrailing zeros in 100!: 24',
        timeComplexity: 'O(log5 n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int trailingZeroes(int n) {
    int count = 0;
    while (n >= 5) {
        n /= 5;
        count += n;
    }
    return count;
}

int main() {
    cout << "Trailing zeros in 25!:  " << trailingZeroes(25) << "\\n";
    cout << "Trailing zeros in 100!: " << trailingZeroes(100) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int trailingZeroes(int n) {
        int count = 0;
        while (n >= 5) {
            n /= 5;
            count += n;
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println("Trailing zeros in 25!:  " + trailingZeroes(25));
        System.out.println("Trailing zeros in 100!: " + trailingZeroes(100));
    }
}`,
          python: `def trailing_zeroes(n):
    count = 0
    while n >= 5:
        n //= 5
        count += n
    return count


if __name__ == "__main__":
    print("Trailing zeros in 25!: ", trailing_zeroes(25))
    print("Trailing zeros in 100!:", trailing_zeroes(100))`,
        },
      },
      {
        id: 'math-9',
        title: 'Check if a number is a perfect square.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Binary search between 1 and n for an integer mid such that mid * mid == n. Using division mid == n / mid or 64-bit arithmetic avoids overflow without floating-point precision loss.',
        sampleInput: 'n = 49, 50',
        sampleOutput: '49: true\n50: false',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

bool isPerfectSquare(long long n) {
    if (n < 0) return false;
    if (n < 2) return true;
    long long low = 1, high = n / 2;
    while (low <= high) {
        long long mid = low + (high - low) / 2;
        if (mid == n / mid && n % mid == 0) return true;
        if (mid < n / mid) low = mid + 1;
        else high = mid - 1;
    }
    return false;
}

int main() {
    cout << "49: " << (isPerfectSquare(49) ? "true" : "false") << "\\n";
    cout << "50: " << (isPerfectSquare(50) ? "true" : "false") << "\\n";
    return 0;
}`,
          java: `public class Main {
    static boolean isPerfectSquare(long n) {
        if (n < 0) return false;
        if (n < 2) return true;
        long low = 1, high = n / 2;
        while (low <= high) {
            long mid = low + (high - low) / 2;
            if (mid == n / mid && n % mid == 0) return true;
            if (mid < n / mid) low = mid + 1;
            else high = mid - 1;
        }
        return false;
    }

    public static void main(String[] args) {
        System.out.println("49: " + isPerfectSquare(49));
        System.out.println("50: " + isPerfectSquare(50));
    }
}`,
          python: `def is_perfect_square(n):
    if n < 0:
        return False
    if n < 2:
        return True
    low, high = 1, n // 2
    while low <= high:
        mid = (low + high) // 2
        sq = mid * mid
        if sq == n:
            return True
        if sq < n:
            low = mid + 1
        else:
            high = mid - 1
    return False


if __name__ == "__main__":
    print("49:", is_perfect_square(49))
    print("50:", is_perfect_square(50))`,
        },
      },
      {
        id: 'math-10',
        title: 'Convert a decimal number to binary/octal/hexadecimal.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Repeatedly divide the number by the target base (2, 8, or 16) and map each remainder through the digit alphabet "0123456789ABCDEF". Reverse the collected digits at the end.',
        sampleInput: 'n = 255',
        sampleOutput: '255 in binary: 11111111\n255 in octal:  377\n255 in hex:    FF',
        timeComplexity: 'O(log_b n)',
        spaceComplexity: 'O(log_b n)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

string toBase(long long n, int base) {
    if (n == 0) return "0";
    const string digits = "0123456789ABCDEF";
    bool neg = n < 0;
    unsigned long long val = neg ? static_cast<unsigned long long>(-n)
                                 : static_cast<unsigned long long>(n);

    string res;
    while (val > 0) {
        res.push_back(digits[val % base]);
        val /= base;
    }
    if (neg) res.push_back('-');
    reverse(res.begin(), res.end());
    return res;
}

int main() {
    long long n = 255;
    cout << n << " in binary: " << toBase(n, 2) << "\\n";
    cout << n << " in octal:  " << toBase(n, 8) << "\\n";
    cout << n << " in hex:    " << toBase(n, 16) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static String toBase(long n, int base) {
        if (n == 0) return "0";
        String digits = "0123456789ABCDEF";
        boolean neg = n < 0;
        long val = Math.abs(n);

        StringBuilder sb = new StringBuilder();
        while (val > 0) {
            sb.append(digits.charAt((int) (val % base)));
            val /= base;
        }
        if (neg) sb.append('-');
        return sb.reverse().toString();
    }

    public static void main(String[] args) {
        long n = 255;
        System.out.println(n + " in binary: " + toBase(n, 2));
        System.out.println(n + " in octal:  " + toBase(n, 8));
        System.out.println(n + " in hex:    " + toBase(n, 16));
    }
}`,
          python: `def to_base(n, base):
    if n == 0:
        return "0"
    digits = "0123456789ABCDEF"
    neg = n < 0
    val = abs(n)
    out = []
    while val > 0:
        out.append(digits[val % base])
        val //= base
    if neg:
        out.append("-")
    return "".join(reversed(out))


if __name__ == "__main__":
    n = 255
    print(f"{n} in binary: {to_base(n, 2)}")
    print(f"{n} in octal:  {to_base(n, 8)}")
    print(f"{n} in hex:    {to_base(n, 16)}")`,
        },
      },
      {
        id: 'math-11',
        title: 'Find all divisors of a number.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Divisors come in pairs (i, n / i). Iterate i from 1 to sqrt(n); append i to the small list and n / i to the large list (when distinct), then concatenate in sorted order.',
        sampleInput: 'n = 36',
        sampleOutput: 'Divisors of 36: [1, 2, 3, 4, 6, 9, 12, 18, 36]',
        timeComplexity: 'O(sqrt(n))',
        spaceComplexity: 'O(d(n))',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<long long> getDivisors(long long n) {
    vector<long long> small, large;
    for (long long i = 1; i * i <= n; ++i) {
        if (n % i == 0) {
            small.push_back(i);
            if (i != n / i) large.push_back(n / i);
        }
    }
    small.insert(small.end(), large.rbegin(), large.rend());
    return small;
}

int main() {
    long long n = 36;
    vector<long long> divs = getDivisors(n);
    cout << "Divisors of " << n << ": ";
    for (long long d : divs) cout << d << " ";
    cout << "\\n";
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static List<Long> getDivisors(long n) {
        List<Long> small = new ArrayList<>(), large = new ArrayList<>();
        for (long i = 1; i * i <= n; i++) {
            if (n % i == 0) {
                small.add(i);
                if (i != n / i) large.add(n / i);
            }
        }
        Collections.reverse(large);
        small.addAll(large);
        return small;
    }

    public static void main(String[] args) {
        long n = 36;
        System.out.println("Divisors of " + n + ": " + getDivisors(n));
    }
}`,
          python: `def get_divisors(n):
    small, large = [], []
    i = 1
    while i * i <= n:
        if n % i == 0:
            small.append(i)
            if i != n // i:
                large.append(n // i)
        i += 1
    return small + large[::-1]


if __name__ == "__main__":
    n = 36
    print(f"Divisors of {n}:", get_divisors(n))`,
        },
      },
      {
        id: 'math-12',
        title: 'Check if a number is an Armstrong number.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'An Armstrong (narcissistic) number equals the sum of its digits each raised to the power of the total digit count. Count the digits, sum pow(digit, digits), and compare with the original value.',
        sampleInput: 'n = 153, 123',
        sampleOutput: '153: true\n123: false',
        timeComplexity: 'O(d)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

long long intPow(long long base, int exp) {
    long long res = 1;
    for (int i = 0; i < exp; ++i) res *= base;
    return res;
}

bool isArmstrong(int n) {
    if (n < 0) return false;
    int digits = (n == 0) ? 1 : 0;
    for (int t = n; t > 0; t /= 10) digits++;

    long long sum = 0;
    for (int t = n; t > 0; t /= 10) {
        sum += intPow(t % 10, digits);
    }
    return sum == n;
}

int main() {
    cout << "153: " << (isArmstrong(153) ? "true" : "false") << "\\n";
    cout << "123: " << (isArmstrong(123) ? "true" : "false") << "\\n";
    return 0;
}`,
          java: `public class Main {
    static long intPow(long base, int exp) {
        long res = 1;
        for (int i = 0; i < exp; i++) res *= base;
        return res;
    }

    static boolean isArmstrong(int n) {
        if (n < 0) return false;
        int digits = (n == 0) ? 1 : 0;
        for (int t = n; t > 0; t /= 10) digits++;

        long sum = 0;
        for (int t = n; t > 0; t /= 10) {
            sum += intPow(t % 10, digits);
        }
        return sum == n;
    }

    public static void main(String[] args) {
        System.out.println("153: " + isArmstrong(153));
        System.out.println("123: " + isArmstrong(123));
    }
}`,
          python: `def is_armstrong(n):
    if n < 0:
        return False
    s = str(n)
    power = len(s)
    return sum(int(ch) ** power for ch in s) == n


if __name__ == "__main__":
    print("153:", is_armstrong(153))
    print("123:", is_armstrong(123))`,
        },
      },
      {
        id: 'math-13',
        title: 'Find the sum of digits of a number repeatedly until a single digit.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'This is the digital root. Because 10 ≡ 1 (mod 9), a positive integer reduces to 1 + (n - 1) % 9, while 0 stays 0.',
        sampleInput: 'n = 38, 0',
        sampleOutput: 'addDigits(38) = 2\naddDigits(0)  = 0',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int addDigits(int n) {
    if (n == 0) return 0;
    return 1 + (n - 1) % 9;
}

int main() {
    cout << "addDigits(38) = " << addDigits(38) << "\\n";
    cout << "addDigits(0)  = " << addDigits(0) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static int addDigits(int n) {
        if (n == 0) return 0;
        return 1 + (n - 1) % 9;
    }

    public static void main(String[] args) {
        System.out.println("addDigits(38) = " + addDigits(38));
        System.out.println("addDigits(0)  = " + addDigits(0));
    }
}`,
          python: `def add_digits(n):
    if n == 0:
        return 0
    return 1 + (n - 1) % 9


if __name__ == "__main__":
    print("add_digits(38) =", add_digits(38))
    print("add_digits(0)  =", add_digits(0))`,
        },
      },
      {
        id: 'math-14',
        title: 'Compute modular exponentiation.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Use binary exponentiation: square the base and halve the exponent each iteration, multiplying into the result whenever the current exponent bit is 1. Take modulo at every step to stay bounded.',
        sampleInput: '(2, 10, 1000) and (3, 13, 1000000007)',
        sampleOutput: '2^10 mod 1000       = 24\n3^13 mod 1000000007 = 1594323',
        timeComplexity: 'O(log exp)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

long long modPow(long long base, long long exp, long long mod) {
    if (mod == 1) return 0;
    long long res = 1;
    base %= mod;
    if (base < 0) base += mod;

    while (exp > 0) {
        if (exp & 1LL) res = (res * base) % mod;
        base = (base * base) % mod;
        exp >>= 1;
    }
    return res;
}

int main() {
    cout << "2^10 mod 1000       = " << modPow(2, 10, 1000) << "\\n";
    cout << "3^13 mod 1000000007 = " << modPow(3, 13, 1000000007) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static long modPow(long base, long exp, long mod) {
        if (mod == 1) return 0;
        long res = 1;
        base %= mod;
        if (base < 0) base += mod;

        while (exp > 0) {
            if ((exp & 1L) == 1L) res = (res * base) % mod;
            base = (base * base) % mod;
            exp >>= 1;
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println("2^10 mod 1000       = " + modPow(2, 10, 1000));
        System.out.println("3^13 mod 1000000007 = " + modPow(3, 13, 1000000007));
    }
}`,
          python: `def mod_pow(base, exp, mod):
    if mod == 1:
        return 0
    res = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            res = (res * base) % mod
        base = (base * base) % mod
        exp >>= 1
    return res


if __name__ == "__main__":
    print("2^10 mod 1000       =", mod_pow(2, 10, 1000))
    print("3^13 mod 1000000007 =", mod_pow(3, 13, 1000000007))`,
        },
      },
      {
        id: 'math-15',
        title: 'Find the nth term of an arithmetic/geometric progression.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'For an AP with first term a and common difference d, the nth term (1-indexed) is a + (n - 1) * d. For a GP with common ratio r, compute a * r^(n - 1) using fast exponentiation.',
        sampleInput: 'AP(a=2, d=3, n=5), GP(a=2, r=3, n=5)',
        sampleOutput: '5th term of AP (a=2, d=3): 14\n5th term of GP (a=2, r=3): 162',
        timeComplexity: 'O(1) for AP, O(log n) for GP',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

long long nthAP(long long a, long long d, long long n) {
    return a + (n - 1) * d;
}

long long nthGP(long long a, long long r, long long n) {
    long long power = 1, exp = n - 1, base = r;
    while (exp > 0) {
        if (exp & 1LL) power *= base;
        base *= base;
        exp >>= 1;
    }
    return a * power;
}

int main() {
    cout << "5th term of AP (a=2, d=3): " << nthAP(2, 3, 5) << "\\n";
    cout << "5th term of GP (a=2, r=3): " << nthGP(2, 3, 5) << "\\n";
    return 0;
}`,
          java: `public class Main {
    static long nthAP(long a, long d, long n) {
        return a + (n - 1) * d;
    }

    static long nthGP(long a, long r, long n) {
        long power = 1, exp = n - 1, base = r;
        while (exp > 0) {
            if ((exp & 1L) == 1L) power *= base;
            base *= base;
            exp >>= 1;
        }
        return a * power;
    }

    public static void main(String[] args) {
        System.out.println("5th term of AP (a=2, d=3): " + nthAP(2, 3, 5));
        System.out.println("5th term of GP (a=2, r=3): " + nthGP(2, 3, 5));
    }
}`,
          python: `def nth_ap(a, d, n):
    return a + (n - 1) * d


def nth_gp(a, r, n):
    return a * (r ** (n - 1))


if __name__ == "__main__":
    print("5th term of AP (a=2, d=3):", nth_ap(2, 3, 5))
    print("5th term of GP (a=2, r=3):", nth_gp(2, 3, 5))`,
        },
      },
    ],
  },
];
