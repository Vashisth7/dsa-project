import { PracticeTopicGroup } from './types';

export const TOPICS_01_02: PracticeTopicGroup[] = [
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
        sampleInput: 'fixedArr = [1, 2, 3, 4, 5], zeroed[5], filled(5, -1), dyn = [10, 20, 30] -> push_back(40)',
        sampleOutput: 'fixedArr[0]=1, zeroed[0]=0, filled[0]=-1, dyn=[10, 20, 30, 40]',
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
        int[] filled = new int[5];
        Arrays.fill(filled, -1);               // 5 copies of -1
        List<Integer> dyn = new ArrayList<>(Arrays.asList(10, 20, 30)); // dynamic list
        dyn.add(40);

        System.out.println("fixedArr[0]=" + fixedArr[0] + ", zeroed[0]=" + zeroed[0]);
        System.out.println("filled[0]=" + filled[0] + ", dyn=" + dyn);
    }

    public static void main(String[] args) {
        arrayBasics();
    }
}`,
          python: `def array_basics():
    fixed_arr = [1, 2, 3, 4, 5]  # initialized list
    zeroed = [0] * 5             # 5 zeros
    filled = [-1] * 5            # 5 copies of -1
    dyn = [10, 20, 30]           # dynamic list
    dyn.append(40)

    print(f"fixedArr[0]={fixed_arr[0]}, zeroed[0]={zeroed[0]}")
    print(f"filled[0]={filled[0]}, dyn={dyn}")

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
        sampleInput: 'arr[] = [7, 2, 9, -3, 15, 4]',
        sampleOutput: 'Min: -3, Max: 15',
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
    min_val, max_val = find_min_max(a)
    print(f"Min: {min_val}, Max: {max_val}")`,
        },
      },
      {
        id: 'arr-3',
        title: 'Reverse an array without using extra space.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Place two pointers at the start and end of the array and swap their elements while moving inward until the pointers meet. This reverses the array completely in-place.',
        sampleInput: 'arr[] = [1, 2, 3, 4, 5]',
        sampleOutput: '[5, 4, 3, 2, 1]',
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
            int temp = a[l];
            a[l++] = a[r];
            a[r--] = temp;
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
        sampleInput: 'arr[] = [12, 35, 1, 10, 34, 35]',
        sampleOutput: '34',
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
        sampleInput: 'a[] = [1, 2, 2, 5, 9], b[] = [1, 4, 2, 5]',
        sampleOutput: 'a sorted: true, b sorted: false',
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
        sampleInput: 'arr[] = [1, 1, 2, 2, 2, 3, 4, 4, 5]',
        sampleOutput: 'Length: 5, Unique: [1, 2, 3, 4, 5]',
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
        sampleInput: 'arr[] = [1, 2, 3, 4, 5, 6, 7], k = 3',
        sampleOutput: '[5, 6, 7, 1, 2, 3, 4]',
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
        sampleInput: 'arr[] = [1, 2, 4, 5, 6], n = 6',
        sampleOutput: '3',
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
        sampleInput: 'arr[] = [0, 1, 0, 3, 12, 0, 5]',
        sampleOutput: '[1, 3, 12, 5, 0, 0, 0]',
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
        sampleInput: 'arr[] = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
        sampleOutput: '6',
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
        sampleInput: 'a[] = [1, 4, 7, 10], b[] = [2, 3, 6, 8, 12]',
        sampleOutput: '[1, 2, 3, 4, 6, 7, 8, 10, 12]',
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
        sampleInput: 'a[] = [1, 2, 2, 3, 4], b[] = [2, 4, 4, 5, 6]',
        sampleOutput: 'Union: [1, 2, 3, 4, 5, 6], Intersection: [2, 4]',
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
        sampleInput: 'arr[] = [2, 2, 1, 1, 1, 2, 2]',
        sampleOutput: '2',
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
        sampleInput: 'arr[] = [-7, 1, 5, 2, -4, 3, 0]',
        sampleOutput: '3',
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
        sampleInput: 'unsorted[] = [10, 4, 7, 25, 13] (target=25), sorted[] = [4, 7, 10, 13, 25] (target=13)',
        sampleOutput: 'Linear search (25): 3, Binary search (13): 3',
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
        sampleInput: 'arr[] = [16, 17, 4, 3, 5, 2]',
        sampleOutput: '[17, 5, 2]',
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
        sampleInput: 'arr[] = [1000, 11, 445, 1, 330, 3000]',
        sampleOutput: 'Min: 1, Max: 3000',
        timeComplexity: 'O(n) (~3n/2 comparisons)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

pair<int, int> minMaxOptimal(const vector<int>& a) {
    int n = (int)a.size(), minVal, maxVal, i;
    if (n % 2 == 0) {
        minVal = min(a[0], a[1]);
        maxVal = max(a[0], a[1]);
        i = 2;
    } else {
        minVal = maxVal = a[0];
        i = 1;
    }
    while (i + 1 < n) {
        if (a[i] < a[i + 1]) {
            minVal = min(minVal, a[i]);
            maxVal = max(maxVal, a[i + 1]);
        } else {
            minVal = min(minVal, a[i + 1]);
            maxVal = max(maxVal, a[i]);
        }
        i += 2;
    }
    return {minVal, maxVal};
}

int main() {
    vector<int> a = {1000, 11, 445, 1, 330, 3000};
    auto res = minMaxOptimal(a);
    cout << "Min: " << res.first << ", Max: " << res.second << endl;
    return 0;
}`,
          java: `public class Main {
    static int[] minMaxOptimal(int[] a) {
        int n = a.length, minVal, maxVal, i;
        if (n % 2 == 0) {
            minVal = Math.min(a[0], a[1]);
            maxVal = Math.max(a[0], a[1]);
            i = 2;
        } else {
            minVal = maxVal = a[0];
            i = 1;
        }
        while (i + 1 < n) {
            if (a[i] < a[i + 1]) {
                minVal = Math.min(minVal, a[i]);
                maxVal = Math.max(maxVal, a[i + 1]);
            } else {
                minVal = Math.min(minVal, a[i + 1]);
                maxVal = Math.max(maxVal, a[i]);
            }
            i += 2;
        }
        return new int[]{minVal, maxVal};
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
        min_val, max_val = (a[0], a[1]) if a[0] < a[1] else (a[1], a[0])
        i = 2
    else:
        min_val = max_val = a[0]
        i = 1
    while i + 1 < n:
        if a[i] < a[i + 1]:
            if a[i] < min_val: min_val = a[i]
            if a[i + 1] > max_val: max_val = a[i + 1]
        else:
            if a[i + 1] < min_val: min_val = a[i + 1]
            if a[i] > max_val: max_val = a[i]
        i += 2
    return min_val, max_val

if __name__ == "__main__":
    a = [1000, 11, 445, 1, 330, 3000]
    min_val, max_val = min_max_optimal(a)
    print(f"Min: {min_val}, Max: {max_val}")`,
        },
      },
      {
        id: 'arr-18',
        title: 'Sort an array of 0s, 1s, and 2s (Dutch National Flag).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Maintain three boundaries: low (next slot for 0), mid (current element), and high (next slot for 2). Swap 0s to low (advancing both), leave 1s in place (advancing mid), and swap 2s to high (decrementing high only because the swapped element is unexamined).',
        sampleInput: 'arr[] = [2, 0, 2, 1, 1, 0]',
        sampleOutput: '[0, 0, 1, 1, 2, 2]',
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
        sampleInput: 'arr[] = [10, 2, -2, -20, 10], target = -10',
        sampleOutput: '[0, 3]',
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
        sampleInput: 'arr[] = [100, 4, 200, 1, 3, 2]',
        sampleOutput: '4',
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
