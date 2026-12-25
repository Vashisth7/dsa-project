import { PracticeTopicGroup } from './types';

export const TOPICS_01_02: PracticeTopicGroup[] = [
  {
    id: 'complexity',
    order: 1,
    title: 'Time & Space Complexity',
    icon: 'O()',
    description: 'Master Big O analysis, recurrences, and auxiliary space.',
    questions: [
      {
        id: 'tsc-1',
        title: 'What is Big O notation? Explain with examples.',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Big O notation describes the upper bound of how an algorithm\'s runtime or memory grows as input size n increases, ignoring constant factors and lower-order terms. For example, direct array indexing is O(1), a single scan is O(n), and nested loops over n elements are O(n²).',
        timeComplexity: 'O(1) / O(n) / O(n²)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int getFirst(const vector<int>& a) {       // O(1)
    return a[0];
}

int linearSum(const vector<int>& a) {      // O(n)
    int sum = 0;
    for (int x : a) sum += x;
    return sum;
}

int countPairs(const vector<int>& a) {     // O(n^2)
    int n = (int)a.size(), count = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            count++;
    return count;
}

int main() {
    vector<int> a = {1, 2, 3, 4};
    cout << "First (O(1)): " << getFirst(a) << endl;
    cout << "Sum (O(n)): " << linearSum(a) << endl;
    cout << "Pairs (O(n^2)): " << countPairs(a) << endl;
    return 0;
}`,
          java: `public class Main {
    static int getFirst(int[] a) {        // O(1)
        return a[0];
    }

    static int linearSum(int[] a) {       // O(n)
        int sum = 0;
        for (int x : a) sum += x;
        return sum;
    }

    static int countPairs(int[] a) {      // O(n^2)
        int n = a.length, count = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                count++;
        return count;
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3, 4};
        System.out.println("First (O(1)): " + getFirst(a));
        System.out.println("Sum (O(n)): " + linearSum(a));
        System.out.println("Pairs (O(n^2)): " + countPairs(a));
    }
}`,
          python: `def get_first(a):        # O(1)
    return a[0]

def linear_sum(a):       # O(n)
    total = 0
    for x in a:
        total += x
    return total

def count_pairs(a):      # O(n^2)
    n, count = len(a), 0
    for _ in range(n):
        for _ in range(n):
            count += 1
    return count

if __name__ == "__main__":
    a = [1, 2, 3, 4]
    print("First (O(1)):", get_first(a))
    print("Sum (O(n)):", linear_sum(a))
    print("Pairs (O(n^2)):", count_pairs(a))`,
        },
      },
      {
        id: 'tsc-2',
        title: 'Find the time complexity of: for(i=0; i<n; i++) for(j=0; j<n; j++) sum += a[i][j];',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'The outer loop executes n times, and for each iteration the inner loop also executes n times performing O(1) addition. Therefore the total number of operations is n × n = n², giving O(n²) time and O(1) auxiliary space.',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

long long matrixSum(const vector<vector<int>>& a) {
    int n = (int)a.size();
    long long sum = 0;
    for (int i = 0; i < n; i++) {       // runs n times
        for (int j = 0; j < n; j++) {   // runs n times per i
            sum += a[i][j];             // O(1) work -> O(n^2) total
        }
    }
    return sum;
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    cout << "Matrix sum: " << matrixSum(mat) << endl;
    return 0;
}`,
          java: `public class Main {
    static long matrixSum(int[][] a) {
        int n = a.length;
        long sum = 0;
        for (int i = 0; i < n; i++) {       // runs n times
            for (int j = 0; j < n; j++) {   // runs n times per i
                sum += a[i][j];             // O(1) work -> O(n^2) total
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        System.out.println("Matrix sum: " + matrixSum(mat));
    }
}`,
          python: `def matrix_sum(a):
    n = len(a)
    total = 0
    for i in range(n):          # runs n times
        for j in range(n):      # runs n times per i
            total += a[i][j]    # O(1) work -> O(n^2) total
    return total

if __name__ == "__main__":
    mat = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
    ]
    print("Matrix sum:", matrix_sum(mat))`,
        },
      },
      {
        id: 'tsc-3',
        title: 'What is the time complexity of binary search?',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Binary search cuts the sorted search space in half after each comparison. Starting with n elements, after k steps the remaining size is n / 2^k, which reaches 1 when k = log₂(n), yielding O(log n) time and O(1) iterative space.',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& a, int target) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> a = {2, 5, 8, 12, 16, 23, 38, 56};
    int target = 23;
    cout << "Index of " << target << ": " << binarySearch(a, target) << endl;
    return 0;
}`,
          java: `public class Main {
    static int binarySearch(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] a = {2, 5, 8, 12, 16, 23, 38, 56};
        int target = 23;
        System.out.println("Index of " + target + ": " + binarySearch(a, target));
    }
}`,
          python: `def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

if __name__ == "__main__":
    a = [2, 5, 8, 12, 16, 23, 38, 56]
    target = 23
    print(f"Index of {target}:", binary_search(a, target))`,
        },
      },
      {
        id: 'tsc-4',
        title: 'Differentiate between O(1), O(n), O(log n), O(n log n), and O(n²).',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Ordered fastest to slowest growth: O(1) is constant (hash lookup), O(log n) halves the problem each step (binary search), O(n) scales linearly (single loop), O(n log n) combines linear passes with halving (merge sort), and O(n²) grows quadratically (nested loops).',
        timeComplexity: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void growthClasses(vector<int>& a) {
    int n = (int)a.size();
    int first = a[0];                          // O(1)

    int logOps = 0;
    for (int i = 1; i < n; i *= 2) logOps++;   // O(log n)

    int linOps = 0;
    for (int i = 0; i < n; i++) linOps++;      // O(n)

    sort(a.begin(), a.end());                  // O(n log n)

    int quadOps = 0;
    for (int i = 0; i < n; i++)                // O(n^2)
        for (int j = 0; j < n; j++) quadOps++;

    cout << "O(1) first: " << first << endl;
    cout << "O(log n) ops: " << logOps << endl;
    cout << "O(n) ops: " << linOps << endl;
    cout << "O(n log n) sorted[0]: " << a[0] << endl;
    cout << "O(n^2) ops: " << quadOps << endl;
}

int main() {
    vector<int> a = {8, 3, 5, 1, 7, 2, 6, 4};
    growthClasses(a);
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void growthClasses(int[] a) {
        int n = a.length;
        int first = a[0];                          // O(1)

        int logOps = 0;
        for (int i = 1; i < n; i *= 2) logOps++;   // O(log n)

        int linOps = 0;
        for (int i = 0; i < n; i++) linOps++;      // O(n)

        Arrays.sort(a);                            // O(n log n)

        int quadOps = 0;
        for (int i = 0; i < n; i++)                // O(n^2)
            for (int j = 0; j < n; j++) quadOps++;

        System.out.println("O(1) first: " + first);
        System.out.println("O(log n) ops: " + logOps);
        System.out.println("O(n) ops: " + linOps);
        System.out.println("O(n log n) sorted[0]: " + a[0]);
        System.out.println("O(n^2) ops: " + quadOps);
    }

    public static void main(String[] args) {
        int[] a = {8, 3, 5, 1, 7, 2, 6, 4};
        growthClasses(a);
    }
}`,
          python: `def growth_classes(a):
    n = len(a)
    first = a[0]                      # O(1)

    log_ops = 0
    i = 1
    while i < n:                      # O(log n)
        log_ops += 1
        i *= 2

    lin_ops = 0
    for _ in range(n):                # O(n)
        lin_ops += 1

    a.sort()                          # O(n log n)

    quad_ops = 0
    for _ in range(n):                # O(n^2)
        for _ in range(n):
            quad_ops += 1

    print("O(1) first:", first)
    print("O(log n) ops:", log_ops)
    print("O(n) ops:", lin_ops)
    print("O(n log n) sorted[0]:", a[0])
    print("O(n^2) ops:", quad_ops)

if __name__ == "__main__":
    a = [8, 3, 5, 1, 7, 2, 6, 4]
    growth_classes(a)`,
        },
      },
      {
        id: 'tsc-5',
        title: 'What is space complexity? How is it different from auxiliary space?',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Space complexity measures total memory used by an algorithm including both the input storage and extra working memory. Auxiliary space counts only the temporary extra memory allocated by the algorithm (variables, data structures, recursion stack), excluding the input.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'Total O(n) vs Auxiliary O(1) / O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

// Auxiliary space: O(1) | Total space: O(n) (input vector)
int sumInPlace(const vector<int>& a) {
    int total = 0;
    for (int x : a) total += x;
    return total;
}

// Auxiliary space: O(n) | Total space: O(n)
vector<int> doubleCopy(const vector<int>& a) {
    vector<int> out;
    out.reserve(a.size());
    for (int x : a) out.push_back(x * 2);
    return out;
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5};
    cout << "Sum (aux O(1)): " << sumInPlace(a) << endl;
    vector<int> doubled = doubleCopy(a);
    cout << "Doubled (aux O(n)): ";
    for (int x : doubled) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    // Auxiliary space: O(1) | Total space: O(n) (input array)
    static int sumInPlace(int[] a) {
        int total = 0;
        for (int x : a) total += x;
        return total;
    }

    // Auxiliary space: O(n) | Total space: O(n)
    static int[] doubleCopy(int[] a) {
        int[] out = new int[a.length];
        for (int i = 0; i < a.length; i++) out[i] = a[i] * 2;
        return out;
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3, 4, 5};
        System.out.println("Sum (aux O(1)): " + sumInPlace(a));
        System.out.println("Doubled (aux O(n)): " + Arrays.toString(doubleCopy(a)));
    }
}`,
          python: `# Auxiliary space: O(1) | Total space: O(n) (input list)
def sum_in_place(a):
    total = 0
    for x in a:
        total += x
    return total

# Auxiliary space: O(n) | Total space: O(n)
def double_copy(a):
    return [x * 2 for x in a]

if __name__ == "__main__":
    a = [1, 2, 3, 4, 5]
    print("Sum (aux O(1)):", sum_in_place(a))
    print("Doubled (aux O(n)):", double_copy(a))`,
        },
      },
      {
        id: 'tsc-6',
        title: 'Find the time complexity of recursive Fibonacci.',
        difficulty: 'Medium',
        kind: 'concept',
        explanation:
          'The recurrence is T(n) = T(n-1) + T(n-2) + O(1). Because each call spawns two overlapping subproblems, the recursion tree has roughly 2^n nodes (tightly O(φ^n) where φ ≈ 1.618), while the call stack depth is O(n).',
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

// Recurrence: T(n) = T(n-1) + T(n-2) + O(1) => O(2^n), tight O(phi^n)
int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    int n = 10;
    cout << "fib(" << n << ") = " << fib(n) << endl;
    return 0;
}`,
          java: `public class Main {
    // Recurrence: T(n) = T(n-1) + T(n-2) + O(1) => O(2^n), tight O(phi^n)
    static int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        int n = 10;
        System.out.println("fib(" + n + ") = " + fib(n));
    }
}`,
          python: `# Recurrence: T(n) = T(n-1) + T(n-2) + O(1) => O(2^n), tight O(phi^n)
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

if __name__ == "__main__":
    n = 10
    print(f"fib({n}) =", fib(n))`,
        },
      },
      {
        id: 'tsc-7',
        title: 'What is the time complexity of merging two sorted arrays of sizes m and n?',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Using two pointers, each comparison appends one element from either array to the merged output and advances that pointer. Every element is visited exactly once, giving O(m + n) time and O(m + n) auxiliary space for the output array.',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(m + n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> mergeSorted(const vector<int>& a, const vector<int>& b) {
    int i = 0, j = 0, m = (int)a.size(), n = (int)b.size();
    vector<int> res;
    res.reserve(m + n);
    while (i < m && j < n)
        res.push_back(a[i] <= b[j] ? a[i++] : b[j++]);
    while (i < m) res.push_back(a[i++]);
    while (j < n) res.push_back(b[j++]);
    return res;
}

int main() {
    vector<int> a = {1, 3, 5, 7};
    vector<int> b = {2, 4, 6, 8, 9};
    vector<int> merged = mergeSorted(a, b);
    cout << "Merged: ";
    for (int x : merged) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int[] mergeSorted(int[] a, int[] b) {
        int i = 0, j = 0, k = 0;
        int[] res = new int[a.length + b.length];
        while (i < a.length && j < b.length)
            res[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
        while (i < a.length) res[k++] = a[i++];
        while (j < b.length) res[k++] = b[j++];
        return res;
    }

    public static void main(String[] args) {
        int[] a = {1, 3, 5, 7};
        int[] b = {2, 4, 6, 8, 9};
        System.out.println("Merged: " + Arrays.toString(mergeSorted(a, b)));
    }
}`,
          python: `def merge_sorted(a, b):
    i = j = 0
    res = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            res.append(a[i]); i += 1
        else:
            res.append(b[j]); j += 1
    res.extend(a[i:])
    res.extend(b[j:])
    return res

if __name__ == "__main__":
    a = [1, 3, 5, 7]
    b = [2, 4, 6, 8, 9]
    print("Merged:", merge_sorted(a, b))`,
        },
      },
      {
        id: 'tsc-8',
        title: 'Explain amortized analysis with an example.',
        difficulty: 'Medium',
        kind: 'concept',
        explanation:
          'Amortized analysis averages the cost of a sequence of operations to guarantee the per-operation cost over the worst-case sequence. A classic example is dynamic array doubling: most appends cost O(1), and resizing copies n elements only at powers of 2, so total work for n pushes is < 3n, yielding O(1) amortized time per push.',
        timeComplexity: 'O(1) amortized (O(n) worst single push)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

struct DynamicArray {
    int* data = new int[1];
    int sz = 0, cap = 1;

    void push(int x) {
        if (sz == cap) {                 // rare O(n) resize
            int* next = new int[cap * 2];
            for (int i = 0; i < sz; i++) next[i] = data[i];
            delete[] data;
            data = next;
            cap *= 2;
        }
        data[sz++] = x;                  // usually O(1)
    }

    ~DynamicArray() { delete[] data; }
};

int main() {
    DynamicArray arr;
    for (int i = 1; i <= 10; i++) {
        arr.push(i * 10);
        cout << "push(" << i * 10 << ") -> size=" << arr.sz
             << ", cap=" << arr.cap << endl;
    }
    return 0;
}`,
          java: `public class Main {
    static class DynamicArray {
        private int[] data = new int[1];
        private int size = 0;

        void push(int x) {
            if (size == data.length) {       // rare O(n) resize
                int[] next = new int[data.length * 2];
                System.arraycopy(data, 0, next, 0, size);
                data = next;
            }
            data[size++] = x;                // usually O(1)
        }

        int size() { return size; }
        int capacity() { return data.length; }
    }

    public static void main(String[] args) {
        DynamicArray arr = new DynamicArray();
        for (int i = 1; i <= 10; i++) {
            arr.push(i * 10);
            System.out.println("push(" + (i * 10) + ") -> size=" + arr.size()
                               + ", cap=" + arr.capacity());
        }
    }
}`,
          python: `class DynamicArray:
    def __init__(self):
        self.data = [None]
        self.size = 0

    def push(self, x):
        if self.size == len(self.data):  # rare O(n) resize
            nxt = [None] * (len(self.data) * 2)
            for i in range(self.size):
                nxt[i] = self.data[i]
            self.data = nxt
        self.data[self.size] = x         # usually O(1)
        self.size += 1

if __name__ == "__main__":
    arr = DynamicArray()
    for i in range(1, 11):
        arr.push(i * 10)
        print(f"push({i * 10}) -> size={arr.size}, cap={len(arr.data)}")`,
        },
      },
      {
        id: 'tsc-9',
        title: 'What is the time complexity of the following: for(i=1; i<n; i*=2)',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Because i doubles on every iteration (1, 2, 4, 8, ..., 2^k), the loop terminates when 2^k >= n, which happens at k = ceil(log₂ n). Therefore the loop runs O(log n) times with O(1) auxiliary space.',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int countDoublings(int n) {
    int steps = 0;
    for (int i = 1; i < n; i *= 2) {  // i takes 2^0, 2^1, ..., < n
        steps++;
    }
    return steps;  // ~ log2(n)
}

int main() {
    int n = 100;
    cout << "Steps for n=" << n << ": " << countDoublings(n) << endl;
    return 0;
}`,
          java: `public class Main {
    static int countDoublings(int n) {
        int steps = 0;
        for (int i = 1; i < n; i *= 2) {  // i takes 2^0, 2^1, ..., < n
            steps++;
        }
        return steps;  // ~ log2(n)
    }

    public static void main(String[] args) {
        int n = 100;
        System.out.println("Steps for n=" + n + ": " + countDoublings(n));
    }
}`,
          python: `def count_doublings(n):
    steps = 0
    i = 1
    while i < n:      # i takes 2^0, 2^1, ..., < n
        steps += 1
        i *= 2
    return steps      # ~ log2(n)

if __name__ == "__main__":
    n = 100
    print(f"Steps for n={n}:", count_doublings(n))`,
        },
      },
      {
        id: 'tsc-10',
        title: 'Compare time complexities of Quick Sort, Merge Sort, and Bubble Sort.',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Quick Sort averages O(n log n) with O(n²) worst case (poor pivots) and O(log n) stack space. Merge Sort guarantees O(n log n) in best, average, and worst cases with O(n) extra space and is stable. Bubble Sort is O(n²) average/worst (O(n) best if already sorted with early exit) and O(1) space.',
        timeComplexity: 'Quick O(n log n) avg / O(n²) worst; Merge O(n log n); Bubble O(n²)',
        spaceComplexity: 'Quick O(log n); Merge O(n); Bubble O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

// Quick Sort:  Best/Avg O(n log n), Worst O(n^2), Space O(log n)
// Merge Sort:  Best/Avg/Worst O(n log n),        Space O(n), Stable
// Bubble Sort: Best O(n), Avg/Worst O(n^2),      Space O(1), Stable
void bubbleSort(vector<int>& a) {
    int n = (int)a.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                swap(a[j], a[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break; // O(n) best case
    }
}

int main() {
    vector<int> a = {64, 34, 25, 12, 22, 11, 90};
    bubbleSort(a);
    cout << "Sorted: ";
    for (int x : a) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    // Quick Sort:  Best/Avg O(n log n), Worst O(n^2), Space O(log n)
    // Merge Sort:  Best/Avg/Worst O(n log n),        Space O(n), Stable
    // Bubble Sort: Best O(n), Avg/Worst O(n^2),      Space O(1), Stable
    static void bubbleSort(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                    swapped = true;
                }
            }
            if (!swapped) break; // O(n) best case
        }
    }

    public static void main(String[] args) {
        int[] a = {64, 34, 25, 12, 22, 11, 90};
        bubbleSort(a);
        System.out.println("Sorted: " + Arrays.toString(a));
    }
}`,
          python: `# Quick Sort:  Best/Avg O(n log n), Worst O(n^2), Space O(log n)
# Merge Sort:  Best/Avg/Worst O(n log n),        Space O(n), Stable
# Bubble Sort: Best O(n), Avg/Worst O(n^2),      Space O(1), Stable
def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            break  # O(n) best case

if __name__ == "__main__":
    a = [64, 34, 25, 12, 22, 11, 90]
    bubble_sort(a)
    print("Sorted:", a)`,
        },
      },
    ],
  },
  {
    id: 'arrays',
    order: 2,
    title: 'Arrays',
    icon: '[]',
    description: 'Essential array manipulation, Kadane\'s, DNF, and subarrays.',
    questions: [
      {
        id: 'arr-1',
        title: 'How do you declare and initialize an array?',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Arrays store contiguous elements of the same type for O(1) index access. Languages provide both fixed-size arrays and resizable dynamic arrays (std::vector in C++, ArrayList in Java, list in Python).',
        timeComplexity: 'O(n) to initialize',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

void arrayBasics() {
    int fixedArr[5] = {1, 2, 3, 4, 5};     // static array
    int zeroed[5] = {};                    // all zeros
    vector<int> dyn = {10, 20, 30};        // dynamic array
    vector<int> filled(5, -1);             // 5 copies of -1
    dyn.push_back(40);

    cout << "fixedArr[0]=" << fixedArr[0] << ", zeroed[0]=" << zeroed[0] << endl;
    cout << "filled[0]=" << filled[0] << ", dyn: ";
    for (int x : dyn) cout << x << " ";
    cout << endl;
}

int main() {
    arrayBasics();
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void arrayBasics() {
        int[] fixedArr = {1, 2, 3, 4, 5};      // initialized array
        int[] zeroed = new int[5];             // defaults to 0
        List<Integer> dyn = new ArrayList<>(); // dynamic list
        dyn.add(10);
        dyn.add(20);

        System.out.println("fixedArr: " + Arrays.toString(fixedArr));
        System.out.println("zeroed: " + Arrays.toString(zeroed));
        System.out.println("dyn: " + dyn);
    }

    public static void main(String[] args) {
        arrayBasics();
    }
}`,
          python: `def array_basics():
    arr = [1, 2, 3, 4, 5]      # dynamic list
    zeroed = [0] * 5           # 5 zeros
    filled = [-1] * 5          # 5 copies of -1
    arr.append(6)

    print("arr:", arr)
    print("zeroed:", zeroed)
    print("filled:", filled)

if __name__ == "__main__":
    array_basics()`,
        },
      },
      {
        id: 'arr-2',
        title: 'Find the largest and smallest element in an array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Initialize both minVal and maxVal to the first element, then scan the array once updating them whenever a smaller or larger value is encountered.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

pair<int, int> findMinMax(const vector<int>& a) {
    int minVal = a[0], maxVal = a[0];
    for (int i = 1; i < (int)a.size(); i++) {
        if (a[i] < minVal) minVal = a[i];
        if (a[i] > maxVal) maxVal = a[i];
    }
    return {minVal, maxVal};
}

int main() {
    vector<int> a = {7, 2, 9, -3, 15, 4};
    auto res = findMinMax(a);
    cout << "Min: " << res.first << ", Max: " << res.second << endl;
    return 0;
}`,
          java: `public class Main {
    static int[] findMinMax(int[] a) {
        int minVal = a[0], maxVal = a[0];
        for (int i = 1; i < a.length; i++) {
            if (a[i] < minVal) minVal = a[i];
            if (a[i] > maxVal) maxVal = a[i];
        }
        return new int[]{minVal, maxVal};
    }

    public static void main(String[] args) {
        int[] a = {7, 2, 9, -3, 15, 4};
        int[] res = findMinMax(a);
        System.out.println("Min: " + res[0] + ", Max: " + res[1]);
    }
}`,
          python: `def find_min_max(a):
    min_val = max_val = a[0]
    for x in a[1:]:
        if x < min_val:
            min_val = x
        if x > max_val:
            max_val = x
    return min_val, max_val

if __name__ == "__main__":
    a = [7, 2, 9, -3, 15, 4]
    mn, mx = find_min_max(a)
    print(f"Min: {mn}, Max: {mx}")`,
        },
      },
      {
        id: 'arr-3',
        title: 'Reverse an array without using extra space.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Place two pointers at the start and end of the array and swap their elements while moving inward until the pointers meet. This reverses the array completely in-place.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

void reverseArray(vector<int>& a) {
    int l = 0, r = (int)a.size() - 1;
    while (l < r) {
        swap(a[l++], a[r--]);
    }
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5};
    reverseArray(a);
    cout << "Reversed: ";
    for (int x : a) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void reverseArray(int[] a) {
        int l = 0, r = a.length - 1;
        while (l < r) {
            int tmp = a[l];
            a[l++] = a[r];
            a[r--] = tmp;
        }
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3, 4, 5};
        reverseArray(a);
        System.out.println("Reversed: " + Arrays.toString(a));
    }
}`,
          python: `def reverse_array(a):
    l, r = 0, len(a) - 1
    while l < r:
        a[l], a[r] = a[r], a[l]
        l += 1
        r -= 1

if __name__ == "__main__":
    a = [1, 2, 3, 4, 5]
    reverse_array(a)
    print("Reversed:", a)`,
        },
      },
      {
        id: 'arr-4',
        title: 'Find the second largest element in an array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Track both the largest (first) and second largest (second) distinct values in one pass. When a value exceeds first, demote first to second; otherwise update second if the value is strictly between second and first.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <climits>
#include <iostream>
#include <vector>
using namespace std;

int secondLargest(const vector<int>& a) {
    long long first = LLONG_MIN, second = LLONG_MIN;
    for (int x : a) {
        if (x > first) {
            second = first;
            first = x;
        } else if (x > second && x < first) {
            second = x;
        }
    }
    return second == LLONG_MIN ? -1 : (int)second;
}

int main() {
    vector<int> a = {12, 35, 1, 10, 34, 35};
    cout << "Second largest: " << secondLargest(a) << endl;
    return 0;
}`,
          java: `public class Main {
    static int secondLargest(int[] a) {
        long first = Long.MIN_VALUE, second = Long.MIN_VALUE;
        for (int x : a) {
            if (x > first) {
                second = first;
                first = x;
            } else if (x > second && x < first) {
                second = x;
            }
        }
        return second == Long.MIN_VALUE ? -1 : (int) second;
    }

    public static void main(String[] args) {
        int[] a = {12, 35, 1, 10, 34, 35};
        System.out.println("Second largest: " + secondLargest(a));
    }
}`,
          python: `def second_largest(a):
    first = second = float('-inf')
    for x in a:
        if x > first:
            second, first = first, x
        elif second < x < first:
            second = x
    return -1 if second == float('-inf') else second

if __name__ == "__main__":
    a = [12, 35, 1, 10, 34, 35]
    print("Second largest:", second_largest(a))`,
        },
      },
      {
        id: 'arr-5',
        title: 'Check if an array is sorted.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Scan adjacent pairs from left to right; if any element is smaller than its predecessor, the array is not sorted in non-decreasing order.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

bool isSorted(const vector<int>& a) {
    for (int i = 1; i < (int)a.size(); i++) {
        if (a[i] < a[i - 1]) return false;
    }
    return true;
}

int main() {
    vector<int> a = {1, 2, 2, 5, 9};
    vector<int> b = {1, 4, 2, 5};
    cout << boolalpha << "a sorted: " << isSorted(a) << endl;
    cout << "b sorted: " << isSorted(b) << endl;
    return 0;
}`,
          java: `public class Main {
    static boolean isSorted(int[] a) {
        for (int i = 1; i < a.length; i++) {
            if (a[i] < a[i - 1]) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 2, 5, 9};
        int[] b = {1, 4, 2, 5};
        System.out.println("a sorted: " + isSorted(a));
        System.out.println("b sorted: " + isSorted(b));
    }
}`,
          python: `def is_sorted(a):
    for i in range(1, len(a)):
        if a[i] < a[i - 1]:
            return False
    return True

if __name__ == "__main__":
    print("a sorted:", is_sorted([1, 2, 2, 5, 9]))
    print("b sorted:", is_sorted([1, 4, 2, 5]))`,
        },
      },
      {
        id: 'arr-6',
        title: 'Remove duplicates from a sorted array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Because the array is sorted, duplicates are adjacent. Maintain a slow write pointer for unique elements and copy each new distinct value found by the fast scan pointer, returning the new length.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int removeDuplicates(vector<int>& a) {
    if (a.empty()) return 0;
    int write = 1;
    for (int read = 1; read < (int)a.size(); read++) {
        if (a[read] != a[write - 1]) {
            a[write++] = a[read];
        }
    }
    return write;
}

int main() {
    vector<int> a = {1, 1, 2, 2, 2, 3, 4, 4, 5};
    int len = removeDuplicates(a);
    cout << "Length: " << len << ", Unique: ";
    for (int i = 0; i < len; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int removeDuplicates(int[] a) {
        if (a.length == 0) return 0;
        int write = 1;
        for (int read = 1; read < a.length; read++) {
            if (a[read] != a[write - 1]) {
                a[write++] = a[read];
            }
        }
        return write;
    }

    public static void main(String[] args) {
        int[] a = {1, 1, 2, 2, 2, 3, 4, 4, 5};
        int len = removeDuplicates(a);
        System.out.println("Length: " + len + ", Unique: "
                           + Arrays.toString(Arrays.copyOf(a, len)));
    }
}`,
          python: `def remove_duplicates(a):
    if not a:
        return 0
    write = 1
    for read in range(1, len(a)):
        if a[read] != a[write - 1]:
            a[write] = a[read]
            write += 1
    return write

if __name__ == "__main__":
    a = [1, 1, 2, 2, 2, 3, 4, 4, 5]
    length = remove_duplicates(a)
    print(f"Length: {length}, Unique:", a[:length])`,
        },
      },
      {
        id: 'arr-7',
        title: 'Rotate an array by k positions.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Use the three-reversal trick for right rotation: normalize k = k % n, reverse the entire array, reverse the first k elements, and finally reverse the remaining n - k elements—all in-place.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void rotateRight(vector<int>& a, int k) {
    int n = (int)a.size();
    if (n == 0) return;
    k %= n;
    reverse(a.begin(), a.end());
    reverse(a.begin(), a.begin() + k);
    reverse(a.begin() + k, a.end());
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5, 6, 7};
    rotateRight(a, 3);
    cout << "Rotated right by 3: ";
    for (int x : a) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void reverse(int[] a, int l, int r) {
        while (l < r) {
            int t = a[l]; a[l++] = a[r]; a[r--] = t;
        }
    }

    static void rotateRight(int[] a, int k) {
        int n = a.length;
        if (n == 0) return;
        k %= n;
        reverse(a, 0, n - 1);
        reverse(a, 0, k - 1);
        reverse(a, k, n - 1);
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3, 4, 5, 6, 7};
        rotateRight(a, 3);
        System.out.println("Rotated right by 3: " + Arrays.toString(a));
    }
}`,
          python: `def rotate_right(a, k):
    n = len(a)
    if n == 0:
        return
    k %= n
    def rev(l, r):
        while l < r:
            a[l], a[r] = a[r], a[l]
            l += 1; r -= 1
    rev(0, n - 1)
    rev(0, k - 1)
    rev(k, n - 1)

if __name__ == "__main__":
    a = [1, 2, 3, 4, 5, 6, 7]
    rotate_right(a, 3)
    print("Rotated right by 3:", a)`,
        },
      },
      {
        id: 'arr-8',
        title: 'Find the missing number in an array of 1 to n.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'XOR all integers from 1 to n with all elements of the array. Every present number cancels itself out (x ^ x = 0), leaving only the missing number without risking integer overflow.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int missingNumber(const vector<int>& a, int n) {
    int xr = 0;
    for (int i = 1; i <= n; i++) xr ^= i;
    for (int x : a) xr ^= x;
    return xr;
}

int main() {
    vector<int> a = {1, 2, 4, 5, 6};
    int n = 6;
    cout << "Missing number: " << missingNumber(a, n) << endl;
    return 0;
}`,
          java: `public class Main {
    static int missingNumber(int[] a, int n) {
        int xr = 0;
        for (int i = 1; i <= n; i++) xr ^= i;
        for (int x : a) xr ^= x;
        return xr;
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 4, 5, 6};
        int n = 6;
        System.out.println("Missing number: " + missingNumber(a, n));
    }
}`,
          python: `def missing_number(a, n):
    xr = 0
    for i in range(1, n + 1):
        xr ^= i
    for x in a:
        xr ^= x
    return xr

if __name__ == "__main__":
    a = [1, 2, 4, 5, 6]
    n = 6
    print("Missing number:", missing_number(a, n))`,
        },
      },
      {
        id: 'arr-9',
        title: 'Move all zeros to the end of an array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Maintain a write pointer for the next non-zero slot. Traverse the array once, swapping each non-zero element forward to preserve the relative order of all non-zero elements.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

void moveZeros(vector<int>& a) {
    int write = 0;
    for (int read = 0; read < (int)a.size(); read++) {
        if (a[read] != 0) {
            swap(a[write++], a[read]);
        }
    }
}

int main() {
    vector<int> a = {0, 1, 0, 3, 12, 0, 5};
    moveZeros(a);
    cout << "After moving zeros: ";
    for (int x : a) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void moveZeros(int[] a) {
        int write = 0;
        for (int read = 0; read < a.length; read++) {
            if (a[read] != 0) {
                int t = a[write];
                a[write++] = a[read];
                a[read] = t;
            }
        }
    }

    public static void main(String[] args) {
        int[] a = {0, 1, 0, 3, 12, 0, 5};
        moveZeros(a);
        System.out.println("After moving zeros: " + Arrays.toString(a));
    }
}`,
          python: `def move_zeros(a):
    write = 0
    for read in range(len(a)):
        if a[read] != 0:
            a[write], a[read] = a[read], a[write]
            write += 1

if __name__ == "__main__":
    a = [0, 1, 0, 3, 12, 0, 5]
    move_zeros(a)
    print("After moving zeros:", a)`,
        },
      },
      {
        id: 'arr-10',
        title: 'Find the maximum subarray sum (Kadane\'s Algorithm).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'At each element, decide whether to extend the current subarray or start fresh at that element: curSum = max(x, curSum + x). Track the global maximum seen so far across all positions.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int maxSubarraySum(const vector<int>& a) {
    int cur = a[0], best = a[0];
    for (int i = 1; i < (int)a.size(); i++) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
    return best;
}

int main() {
    vector<int> a = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << "Max subarray sum: " << maxSubarraySum(a) << endl;
    return 0;
}`,
          java: `public class Main {
    static int maxSubarraySum(int[] a) {
        int cur = a[0], best = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);
            best = Math.max(best, cur);
        }
        return best;
    }

    public static void main(String[] args) {
        int[] a = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
        System.out.println("Max subarray sum: " + maxSubarraySum(a));
    }
}`,
          python: `def max_subarray_sum(a):
    cur = best = a[0]
    for x in a[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best

if __name__ == "__main__":
    a = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
    print("Max subarray sum:", max_subarray_sum(a))`,
        },
      },
      {
        id: 'arr-11',
        title: 'Merge two sorted arrays.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Advance two pointers through the input arrays, always picking the smaller current element for the output array. After one array finishes, append all remaining elements from the other.',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(m + n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> mergeArrays(const vector<int>& a, const vector<int>& b) {
    int i = 0, j = 0;
    vector<int> out;
    out.reserve(a.size() + b.size());
    while (i < (int)a.size() && j < (int)b.size()) {
        out.push_back(a[i] <= b[j] ? a[i++] : b[j++]);
    }
    while (i < (int)a.size()) out.push_back(a[i++]);
    while (j < (int)b.size()) out.push_back(b[j++]);
    return out;
}

int main() {
    vector<int> a = {1, 4, 7, 10};
    vector<int> b = {2, 3, 6, 8, 12};
    vector<int> merged = mergeArrays(a, b);
    cout << "Merged: ";
    for (int x : merged) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int[] mergeArrays(int[] a, int[] b) {
        int i = 0, j = 0, k = 0;
        int[] out = new int[a.length + b.length];
        while (i < a.length && j < b.length) {
            out[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
        }
        while (i < a.length) out[k++] = a[i++];
        while (j < b.length) out[k++] = b[j++];
        return out;
    }

    public static void main(String[] args) {
        int[] a = {1, 4, 7, 10};
        int[] b = {2, 3, 6, 8, 12};
        System.out.println("Merged: " + Arrays.toString(mergeArrays(a, b)));
    }
}`,
          python: `def merge_arrays(a, b):
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    out.extend(a[i:])
    out.extend(b[j:])
    return out

if __name__ == "__main__":
    a = [1, 4, 7, 10]
    b = [2, 3, 6, 8, 12]
    print("Merged:", merge_arrays(a, b))`,
        },
      },
      {
        id: 'arr-12',
        title: 'Find the intersection and union of two arrays.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Insert elements of the first array into a hash set. For union, add all elements of the second array into a copy of the set; for intersection, collect unique elements of the second array that exist in the first set.',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(m + n)',
        solutions: {
          cpp: `#include <iostream>
#include <unordered_set>
#include <utility>
#include <vector>
using namespace std;

pair<vector<int>, vector<int>> unionAndIntersection(
    const vector<int>& a, const vector<int>& b) {
    unordered_set<int> setA(a.begin(), a.end());
    unordered_set<int> uni = setA;
    unordered_set<int> inter;
    for (int x : b) {
        uni.insert(x);
        if (setA.count(x)) inter.insert(x);
    }
    return {
        vector<int>(uni.begin(), uni.end()),
        vector<int>(inter.begin(), inter.end())
    };
}

int main() {
    vector<int> a = {1, 2, 2, 3, 4};
    vector<int> b = {2, 4, 4, 5, 6};
    auto res = unionAndIntersection(a, b);
    cout << "Union: ";
    for (int x : res.first) cout << x << " ";
    cout << endl << "Intersection: ";
    for (int x : res.second) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static Map<String, List<Integer>> unionAndIntersection(int[] a, int[] b) {
        Set<Integer> setA = new HashSet<>();
        for (int x : a) setA.add(x);
        Set<Integer> uni = new HashSet<>(setA);
        Set<Integer> inter = new HashSet<>();
        for (int x : b) {
            uni.add(x);
            if (setA.contains(x)) inter.add(x);
        }
        return Map.of("union", new ArrayList<>(uni),
                      "intersection", new ArrayList<>(inter));
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 2, 3, 4};
        int[] b = {2, 4, 4, 5, 6};
        Map<String, List<Integer>> res = unionAndIntersection(a, b);
        System.out.println("Union: " + res.get("union"));
        System.out.println("Intersection: " + res.get("intersection"));
    }
}`,
          python: `def union_and_intersection(a, b):
    set_a, set_b = set(a), set(b)
    return list(set_a | set_b), list(set_a & set_b)

if __name__ == "__main__":
    a = [1, 2, 2, 3, 4]
    b = [2, 4, 4, 5, 6]
    uni, inter = union_and_intersection(a, b)
    print("Union:", uni)
    print("Intersection:", inter)`,
        },
      },
      {
        id: 'arr-13',
        title: 'Find the majority element in an array.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Boyer-Moore Voting keeps a candidate and a counter: increment when matching the candidate, decrement otherwise, and reset when count hits zero. A second pass verifies the candidate appears strictly more than n/2 times.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int majorityElement(const vector<int>& a) {
    int cand = 0, count = 0;
    for (int x : a) {
        if (count == 0) cand = x;
        count += (x == cand) ? 1 : -1;
    }
    int freq = 0;
    for (int x : a) if (x == cand) freq++;
    return freq > (int)a.size() / 2 ? cand : -1;
}

int main() {
    vector<int> a = {2, 2, 1, 1, 1, 2, 2};
    cout << "Majority element: " << majorityElement(a) << endl;
    return 0;
}`,
          java: `public class Main {
    static int majorityElement(int[] a) {
        int cand = 0, count = 0;
        for (int x : a) {
            if (count == 0) cand = x;
            count += (x == cand) ? 1 : -1;
        }
        int freq = 0;
        for (int x : a) if (x == cand) freq++;
        return freq > a.length / 2 ? cand : -1;
    }

    public static void main(String[] args) {
        int[] a = {2, 2, 1, 1, 1, 2, 2};
        System.out.println("Majority element: " + majorityElement(a));
    }
}`,
          python: `def majority_element(a):
    cand, count = 0, 0
    for x in a:
        if count == 0:
            cand = x
        count += 1 if x == cand else -1
    return cand if a.count(cand) > len(a) // 2 else -1

if __name__ == "__main__":
    a = [2, 2, 1, 1, 1, 2, 2]
    print("Majority element:", majority_element(a))`,
        },
      },
      {
        id: 'arr-14',
        title: 'Find the equilibrium index of an array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Compute totalSum first, then iterate while maintaining leftSum. At index i, rightSum equals totalSum - leftSum - a[i]; if leftSum equals rightSum, i is an equilibrium index.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int equilibriumIndex(const vector<int>& a) {
    long long total = 0, left = 0;
    for (int x : a) total += x;
    for (int i = 0; i < (int)a.size(); i++) {
        if (left == total - left - a[i]) return i;
        left += a[i];
    }
    return -1;
}

int main() {
    vector<int> a = {-7, 1, 5, 2, -4, 3, 0};
    cout << "Equilibrium index: " << equilibriumIndex(a) << endl;
    return 0;
}`,
          java: `public class Main {
    static int equilibriumIndex(int[] a) {
        long total = 0, left = 0;
        for (int x : a) total += x;
        for (int i = 0; i < a.length; i++) {
            if (left == total - left - a[i]) return i;
            left += a[i];
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] a = {-7, 1, 5, 2, -4, 3, 0};
        System.out.println("Equilibrium index: " + equilibriumIndex(a));
    }
}`,
          python: `def equilibrium_index(a):
    total = sum(a)
    left = 0
    for i, x in enumerate(a):
        if left == total - left - x:
            return i
        left += x
    return -1

if __name__ == "__main__":
    a = [-7, 1, 5, 2, -4, 3, 0]
    print("Equilibrium index:", equilibrium_index(a))`,
        },
      },
      {
        id: 'arr-15',
        title: 'Implement linear search and binary search on arrays.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Linear search scans every element sequentially and works on unsorted arrays in O(n) time. Binary search requires a sorted array and halves the search interval each iteration for O(log n) lookup.',
        timeComplexity: 'Linear O(n); Binary O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int linearSearch(const vector<int>& a, int target) {
    for (int i = 0; i < (int)a.size(); i++)
        if (a[i] == target) return i;
    return -1;
}

int binarySearch(const vector<int>& a, int target) {
    int l = 0, r = (int)a.size() - 1;
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (a[m] == target) return m;
        if (a[m] < target) l = m + 1;
        else r = m - 1;
    }
    return -1;
}

int main() {
    vector<int> unsorted = {10, 4, 7, 25, 13};
    vector<int> sorted = {4, 7, 10, 13, 25};
    cout << "Linear search (25): " << linearSearch(unsorted, 25) << endl;
    cout << "Binary search (13): " << binarySearch(sorted, 13) << endl;
    return 0;
}`,
          java: `public class Main {
    static int linearSearch(int[] a, int target) {
        for (int i = 0; i < a.length; i++)
            if (a[i] == target) return i;
        return -1;
    }

    static int binarySearch(int[] a, int target) {
        int l = 0, r = a.length - 1;
        while (l <= r) {
            int m = l + (r - l) / 2;
            if (a[m] == target) return m;
            if (a[m] < target) l = m + 1;
            else r = m - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] unsorted = {10, 4, 7, 25, 13};
        int[] sorted = {4, 7, 10, 13, 25};
        System.out.println("Linear search (25): " + linearSearch(unsorted, 25));
        System.out.println("Binary search (13): " + binarySearch(sorted, 13));
    }
}`,
          python: `def linear_search(a, target):
    for i, x in enumerate(a):
        if x == target:
            return i
    return -1

def binary_search(a, target):
    l, r = 0, len(a) - 1
    while l <= r:
        m = l + (r - l) // 2
        if a[m] == target:
            return m
        if a[m] < target:
            l = m + 1
        else:
            r = m - 1
    return -1

if __name__ == "__main__":
    unsorted = [10, 4, 7, 25, 13]
    sorted_arr = [4, 7, 10, 13, 25]
    print("Linear search (25):", linear_search(unsorted, 25))
    print("Binary search (13):", binary_search(sorted_arr, 13))`,
        },
      },
      {
        id: 'arr-16',
        title: 'Find leaders in an array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'An element is a leader if it is greater than or equal to every element to its right. Scan from right to left while tracking maxSoFar; whenever a[i] >= maxSoFar, record it and update maxSoFar, then reverse the result.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>
using namespace std;

vector<int> findLeaders(const vector<int>& a) {
    vector<int> leaders;
    int maxRight = INT_MIN;
    for (int i = (int)a.size() - 1; i >= 0; i--) {
        if (a[i] >= maxRight) {
            maxRight = a[i];
            leaders.push_back(a[i]);
        }
    }
    reverse(leaders.begin(), leaders.end());
    return leaders;
}

int main() {
    vector<int> a = {16, 17, 4, 3, 5, 2};
    vector<int> leaders = findLeaders(a);
    cout << "Leaders: ";
    for (int x : leaders) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static List<Integer> findLeaders(int[] a) {
        List<Integer> leaders = new ArrayList<>();
        int maxRight = Integer.MIN_VALUE;
        for (int i = a.length - 1; i >= 0; i--) {
            if (a[i] >= maxRight) {
                maxRight = a[i];
                leaders.add(a[i]);
            }
        }
        Collections.reverse(leaders);
        return leaders;
    }

    public static void main(String[] args) {
        int[] a = {16, 17, 4, 3, 5, 2};
        System.out.println("Leaders: " + findLeaders(a));
    }
}`,
          python: `def find_leaders(a):
    leaders = []
    max_right = float('-inf')
    for x in reversed(a):
        if x >= max_right:
            max_right = x
            leaders.append(x)
    leaders.reverse()
    return leaders

if __name__ == "__main__":
    a = [16, 17, 4, 3, 5, 2]
    print("Leaders:", find_leaders(a))`,
        },
      },
      {
        id: 'arr-17',
        title: 'Find the minimum and maximum element using minimum comparisons.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Process elements in pairs: first compare the pair with each other (1 comparison), then compare the smaller to minVal and the larger to maxVal (2 comparisons). This uses roughly 3n/2 comparisons instead of 2n - 2.',
        timeComplexity: 'O(n) (~3n/2 comparisons)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

pair<int, int> minMaxOptimal(const vector<int>& a) {
    int n = (int)a.size(), mn, mx, i;
    if (n % 2 == 0) {
        mn = min(a[0], a[1]);
        mx = max(a[0], a[1]);
        i = 2;
    } else {
        mn = mx = a[0];
        i = 1;
    }
    while (i + 1 < n) {
        if (a[i] < a[i + 1]) {
            mn = min(mn, a[i]);
            mx = max(mx, a[i + 1]);
        } else {
            mn = min(mn, a[i + 1]);
            mx = max(mx, a[i]);
        }
        i += 2;
    }
    return {mn, mx};
}

int main() {
    vector<int> a = {1000, 11, 445, 1, 330, 3000};
    auto res = minMaxOptimal(a);
    cout << "Min: " << res.first << ", Max: " << res.second << endl;
    return 0;
}`,
          java: `public class Main {
    static int[] minMaxOptimal(int[] a) {
        int n = a.length, mn, mx, i;
        if (n % 2 == 0) {
            mn = Math.min(a[0], a[1]);
            mx = Math.max(a[0], a[1]);
            i = 2;
        } else {
            mn = mx = a[0];
            i = 1;
        }
        while (i + 1 < n) {
            if (a[i] < a[i + 1]) {
                mn = Math.min(mn, a[i]);
                mx = Math.max(mx, a[i + 1]);
            } else {
                mn = Math.min(mn, a[i + 1]);
                mx = Math.max(mx, a[i]);
            }
            i += 2;
        }
        return new int[]{mn, mx};
    }

    public static void main(String[] args) {
        int[] a = {1000, 11, 445, 1, 330, 3000};
        int[] res = minMaxOptimal(a);
        System.out.println("Min: " + res[0] + ", Max: " + res[1]);
    }
}`,
          python: `def min_max_optimal(a):
    n = len(a)
    if n % 2 == 0:
        mn, mx = (a[0], a[1]) if a[0] < a[1] else (a[1], a[0])
        i = 2
    else:
        mn = mx = a[0]
        i = 1
    while i + 1 < n:
        if a[i] < a[i + 1]:
            if a[i] < mn: mn = a[i]
            if a[i + 1] > mx: mx = a[i + 1]
        else:
            if a[i + 1] < mn: mn = a[i + 1]
            if a[i] > mx: mx = a[i]
        i += 2
    return mn, mx

if __name__ == "__main__":
    a = [1000, 11, 445, 1, 330, 3000]
    mn, mx = min_max_optimal(a)
    print(f"Min: {mn}, Max: {mx}")`,
        },
      },
      {
        id: 'arr-18',
        title: 'Sort an array of 0s, 1s, and 2s (Dutch National Flag).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Maintain three boundaries: low (next slot for 0), mid (current element), and high (next slot for 2). Swap 0s to low (advancing both), leave 1s in place (advancing mid), and swap 2s to high (decrementing high only because the swapped element is unexamined).',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

void sortColors(vector<int>& a) {
    int low = 0, mid = 0, high = (int)a.size() - 1;
    while (mid <= high) {
        if (a[mid] == 0) swap(a[low++], a[mid++]);
        else if (a[mid] == 1) mid++;
        else swap(a[mid], a[high--]);
    }
}

int main() {
    vector<int> a = {2, 0, 2, 1, 1, 0};
    sortColors(a);
    cout << "Sorted: ";
    for (int x : a) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void sortColors(int[] a) {
        int low = 0, mid = 0, high = a.length - 1;
        while (mid <= high) {
            if (a[mid] == 0) {
                int t = a[low]; a[low++] = a[mid]; a[mid++] = t;
            } else if (a[mid] == 1) {
                mid++;
            } else {
                int t = a[mid]; a[mid] = a[high]; a[high--] = t;
            }
        }
    }

    public static void main(String[] args) {
        int[] a = {2, 0, 2, 1, 1, 0};
        sortColors(a);
        System.out.println("Sorted: " + Arrays.toString(a));
    }
}`,
          python: `def sort_colors(a):
    low, mid, high = 0, 0, len(a) - 1
    while mid <= high:
        if a[mid] == 0:
            a[low], a[mid] = a[mid], a[low]
            low += 1; mid += 1
        elif a[mid] == 1:
            mid += 1
        else:
            a[mid], a[high] = a[high], a[mid]
            high -= 1

if __name__ == "__main__":
    a = [2, 0, 2, 1, 1, 0]
    sort_colors(a)
    print("Sorted:", a)`,
        },
      },
      {
        id: 'arr-19',
        title: 'Find the subarray with given sum.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Using a prefix sum hash map works for both positive and negative numbers. Store the earliest index where each prefix sum occurs; if (prefix - target) was seen at index p, then subarray [p+1..i] sums to target.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <unordered_map>
#include <utility>
#include <vector>
using namespace std;

pair<int, int> subarrayWithSum(const vector<int>& a, long long target) {
    unordered_map<long long, int> seen;
    seen[0] = -1;
    long long prefix = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        prefix += a[i];
        auto it = seen.find(prefix - target);
        if (it != seen.end()) return {it->second + 1, i};
        if (!seen.count(prefix)) seen[prefix] = i;
    }
    return {-1, -1};
}

int main() {
    vector<int> a = {10, 2, -2, -20, 10};
    long long target = -10;
    auto res = subarrayWithSum(a, target);
    cout << "Subarray indices: [" << res.first << ", " << res.second << "]" << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int[] subarrayWithSum(int[] a, long target) {
        Map<Long, Integer> seen = new HashMap<>();
        seen.put(0L, -1);
        long prefix = 0;
        for (int i = 0; i < a.length; i++) {
            prefix += a[i];
            if (seen.containsKey(prefix - target)) {
                return new int[]{seen.get(prefix - target) + 1, i};
            }
            seen.putIfAbsent(prefix, i);
        }
        return new int[]{-1, -1};
    }

    public static void main(String[] args) {
        int[] a = {10, 2, -2, -20, 10};
        long target = -10;
        System.out.println("Subarray indices: " + Arrays.toString(subarrayWithSum(a, target)));
    }
}`,
          python: `def subarray_with_sum(a, target):
    seen = {0: -1}
    prefix = 0
    for i, x in enumerate(a):
        prefix += x
        if prefix - target in seen:
            return seen[prefix - target] + 1, i
        seen.setdefault(prefix, i)
    return -1, -1

if __name__ == "__main__":
    a = [10, 2, -2, -20, 10]
    target = -10
    print("Subarray indices:", subarray_with_sum(a, target))`,
        },
      },
      {
        id: 'arr-20',
        title: 'Find the longest consecutive sequence in an array.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Put all numbers in a hash set. Only start counting upward from x when x - 1 is not in the set, ensuring each consecutive streak is walked exactly once for linear average time.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <unordered_set>
#include <vector>
using namespace std;

int longestConsecutive(const vector<int>& a) {
    unordered_set<int> s(a.begin(), a.end());
    int best = 0;
    for (int x : s) {
        if (!s.count(x - 1)) {
            int cur = x, len = 1;
            while (s.count(cur + 1)) {
                cur++;
                len++;
            }
            best = max(best, len);
        }
    }
    return best;
}

int main() {
    vector<int> a = {100, 4, 200, 1, 3, 2};
    cout << "Longest consecutive length: " << longestConsecutive(a) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int longestConsecutive(int[] a) {
        Set<Integer> s = new HashSet<>();
        for (int x : a) s.add(x);
        int best = 0;
        for (int x : s) {
            if (!s.contains(x - 1)) {
                int cur = x, len = 1;
                while (s.contains(cur + 1)) {
                    cur++;
                    len++;
                }
                best = Math.max(best, len);
            }
        }
        return best;
    }

    public static void main(String[] args) {
        int[] a = {100, 4, 200, 1, 3, 2};
        System.out.println("Longest consecutive length: " + longestConsecutive(a));
    }
}`,
          python: `def longest_consecutive(a):
    s = set(a)
    best = 0
    for x in s:
        if x - 1 not in s:
            cur, length = x, 1
            while cur + 1 in s:
                cur += 1
                length += 1
            best = max(best, length)
    return best

if __name__ == "__main__":
    a = [100, 4, 200, 1, 3, 2]
    print("Longest consecutive length:", longest_consecutive(a))`,
        },
      },
    ],
  },
];
