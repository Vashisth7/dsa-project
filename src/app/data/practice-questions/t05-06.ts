import { PracticeTopicGroup } from './types';

export const TOPICS_05_06: PracticeTopicGroup[] = [
  {
    id: 'searching',
    order: 5,
    title: 'Searching',
    icon: '⌕',
    description: 'Binary search variants, rotated arrays, peaks, and 2D search.',
    questions: [
      {
        id: 'srch-1',
        title: 'Implement linear search.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Linear search scans each element sequentially from index 0 until the target is found or the array ends. It works on both sorted and unsorted data and returns the index of the match or -1 if absent.',
        sampleInput: 'arr[] = [4, 2, 7, 1, 9, 3], target = 7',
        sampleOutput: '2',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int linearSearch(const vector<int>& arr, int target) {
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}

int main() {
    vector<int> arr = {4, 2, 7, 1, 9, 3};
    int target = 7;
    int idx = linearSearch(arr, target);
    cout << "Index of " << target << ": " << idx << endl;
    return 0;
}`,
          java: `public class Main {
    public static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {4, 2, 7, 1, 9, 3};
        int target = 7;
        int idx = linearSearch(arr, target);
        System.out.println("Index of " + target + ": " + idx);
    }
}`,
          python: `def linear_search(arr: list[int], target: int) -> int:
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1


if __name__ == "__main__":
    arr = [4, 2, 7, 1, 9, 3]
    target = 7
    print(f"Index of {target}: {linear_search(arr, target)}")`
        }
      },
      {
        id: 'srch-2',
        title: 'Implement binary search (iterative and recursive).',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Binary search repeatedly compares the target with the middle element of a sorted array and discards the half that cannot contain the target. The iterative version uses O(1) extra space, while the recursive version uses O(log n) call-stack space.',
        sampleInput: 'arr[] = [1, 3, 5, 7, 9, 11], target = 7',
        sampleOutput: 'Iterative index: 3, Recursive index: 3',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1) iterative / O(log n) recursive',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int binarySearchIterative(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int binarySearchRecursive(const vector<int>& arr, int low, int high, int target) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (arr[mid] == target) return mid;
    if (arr[mid] < target) return binarySearchRecursive(arr, mid + 1, high, target);
    return binarySearchRecursive(arr, low, mid - 1, target);
}

int main() {
    vector<int> arr = {1, 3, 5, 7, 9, 11};
    int target = 7;
    cout << "Iterative index: " << binarySearchIterative(arr, target) << endl;
    cout << "Recursive index: " << binarySearchRecursive(arr, 0, (int)arr.size() - 1, target) << endl;
    return 0;
}`,
          java: `public class Main {
    public static int binarySearchIterative(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static int binarySearchRecursive(int[] arr, int low, int high, int target) {
        if (low > high) return -1;
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) return binarySearchRecursive(arr, mid + 1, high, target);
        return binarySearchRecursive(arr, low, mid - 1, target);
    }

    public static void main(String[] args) {
        int[] arr = {1, 3, 5, 7, 9, 11};
        int target = 7;
        System.out.println("Iterative index: " + binarySearchIterative(arr, target));
        System.out.println("Recursive index: " + binarySearchRecursive(arr, 0, arr.length - 1, target));
    }
}`,
          python: `def binary_search_iterative(arr: list[int], target: int) -> int:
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


def binary_search_recursive(arr: list[int], low: int, high: int, target: int) -> int:
    if low > high:
        return -1
    mid = low + (high - low) // 2
    if arr[mid] == target:
        return mid
    if arr[mid] < target:
        return binary_search_recursive(arr, mid + 1, high, target)
    return binary_search_recursive(arr, low, mid - 1, target)


if __name__ == "__main__":
    arr = [1, 3, 5, 7, 9, 11]
    target = 7
    print("Iterative index:", binary_search_iterative(arr, target))
    print("Recursive index:", binary_search_recursive(arr, 0, len(arr) - 1, target))`
        }
      },
      {
        id: 'srch-3',
        title: 'Find the first and last occurrence of an element in a sorted array.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Run two biased binary searches: one records a match and keeps searching left for the first index, while the other records a match and keeps searching right for the last index.',
        sampleInput: 'arr[] = [2, 4, 4, 4, 6, 8], target = 4',
        sampleOutput: 'First: 1, Last: 3',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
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

vector<int> searchRange(const vector<int>& arr, int target) {
    return {findBound(arr, target, true), findBound(arr, target, false)};
}

int main() {
    vector<int> arr = {2, 4, 4, 4, 6, 8};
    int target = 4;
    vector<int> range = searchRange(arr, target);
    cout << "First: " << range[0] << ", Last: " << range[1] << endl;
    return 0;
}`,
          java: `import java.util.Arrays;

public class Main {
    private static int findBound(int[] arr, int target, boolean findFirst) {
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

    public static int[] searchRange(int[] arr, int target) {
        return new int[]{findBound(arr, target, true), findBound(arr, target, false)};
    }

    public static void main(String[] args) {
        int[] arr = {2, 4, 4, 4, 6, 8};
        int target = 4;
        System.out.println("Range: " + Arrays.toString(searchRange(arr, target)));
    }
}`,
          python: `def search_range(arr: list[int], target: int) -> list[int]:
    def find_bound(find_first: bool) -> int:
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

    return [find_bound(True), find_bound(False)]


if __name__ == "__main__":
    arr = [2, 4, 4, 4, 6, 8]
    target = 4
    print("Range:", search_range(arr, target))`
        }
      },
      {
        id: 'srch-4',
        title: 'Search in a rotated sorted array.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'At every midpoint in a rotated sorted array with distinct elements, at least one half is strictly sorted. Check which half is sorted and narrow the search window depending on whether the target lies inside that sorted range.',
        sampleInput: 'arr[] = [4, 5, 6, 7, 0, 1, 2], target = 0',
        sampleOutput: '4',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int searchRotated(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[low] <= arr[mid]) {
            if (arr[low] <= target && target < arr[mid]) high = mid - 1;
            else low = mid + 1;
        } else {
            if (arr[mid] < target && target <= arr[high]) low = mid + 1;
            else high = mid - 1;
        }
    }
    return -1;
}

int main() {
    vector<int> arr = {4, 5, 6, 7, 0, 1, 2};
    int target = 0;
    cout << "Index of " << target << ": " << searchRotated(arr, target) << endl;
    return 0;
}`,
          java: `public class Main {
    public static int searchRotated(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) return mid;
            if (arr[low] <= arr[mid]) {
                if (arr[low] <= target && target < arr[mid]) high = mid - 1;
                else low = mid + 1;
            } else {
                if (arr[mid] < target && target <= arr[high]) low = mid + 1;
                else high = mid - 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {4, 5, 6, 7, 0, 1, 2};
        int target = 0;
        System.out.println("Index of " + target + ": " + searchRotated(arr, target));
    }
}`,
          python: `def search_rotated(arr: list[int], target: int) -> int:
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        if arr[low] <= arr[mid]:
            if arr[low] <= target < arr[mid]:
                high = mid - 1
            else:
                low = mid + 1
        else:
            if arr[mid] < target <= arr[high]:
                low = mid + 1
            else:
                high = mid - 1
    return -1


if __name__ == "__main__":
    arr = [4, 5, 6, 7, 0, 1, 2]
    target = 0
    print(f"Index of {target}: {search_rotated(arr, target)}")`
        }
      },
      {
        id: 'srch-5',
        title: 'Find the peak element in an array.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'A peak element is strictly greater than its neighbors. By comparing arr[mid] with arr[mid + 1], binary search always moves uphill toward a guaranteed peak in logarithmic time.',
        sampleInput: 'arr[] = [1, 2, 1, 3, 5, 6, 4]',
        sampleOutput: 'Peak index: 5 (value 6)',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int findPeakElement(const vector<int>& arr) {
    int low = 0, high = (int)arr.size() - 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] < arr[mid + 1]) low = mid + 1;
        else high = mid;
    }
    return low;
}

int main() {
    vector<int> arr = {1, 2, 1, 3, 5, 6, 4};
    int idx = findPeakElement(arr);
    cout << "Peak index: " << idx << " (value " << arr[idx] << ")" << endl;
    return 0;
}`,
          java: `public class Main {
    public static int findPeakElement(int[] arr) {
        int low = 0, high = arr.length - 1;
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] < arr[mid + 1]) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 1, 3, 5, 6, 4};
        int idx = findPeakElement(arr);
        System.out.println("Peak index: " + idx + " (value " + arr[idx] + ")");
    }
}`,
          python: `def find_peak_element(arr: list[int]) -> int:
    low, high = 0, len(arr) - 1
    while low < high:
        mid = low + (high - low) // 2
        if arr[mid] < arr[mid + 1]:
            low = mid + 1
        else:
            high = mid
    return low


if __name__ == "__main__":
    arr = [1, 2, 1, 3, 5, 6, 4]
    idx = find_peak_element(arr)
    print(f"Peak index: {idx} (value {arr[idx]})")`
        }
      },
      {
        id: 'srch-6',
        title: 'Find the square root of a number using binary search.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Search the answer space [0, x] for the largest integer mid whose square does not exceed x. Use division (mid <= x / mid) or 64-bit arithmetic to avoid integer overflow.',
        sampleInput: 'x = 16; x = 27',
        sampleOutput: 'sqrt(16) = 4, sqrt(27) = 5',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int mySqrt(int x) {
    if (x < 2) return x;
    int low = 1, high = x / 2, ans = 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (mid <= x / mid) {
            ans = mid;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return ans;
}

int main() {
    cout << "sqrt(16) = " << mySqrt(16) << endl;
    cout << "sqrt(27) = " << mySqrt(27) << endl;
    return 0;
}`,
          java: `public class Main {
    public static int mySqrt(int x) {
        if (x < 2) return x;
        int low = 1, high = x / 2, ans = 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (mid <= x / mid) {
                ans = mid;
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return ans;
    }

    public static void main(String[] args) {
        System.out.println("sqrt(16) = " + mySqrt(16));
        System.out.println("sqrt(27) = " + mySqrt(27));
    }
}`,
          python: `def my_sqrt(x: int) -> int:
    if x < 2:
        return x
    low, high, ans = 1, x // 2, 1
    while low <= high:
        mid = low + (high - low) // 2
        if mid * mid <= x:
            ans = mid
            low = mid + 1
        else:
            high = mid - 1
    return ans


if __name__ == "__main__":
    print("sqrt(16) =", my_sqrt(16))
    print("sqrt(27) =", my_sqrt(27))`
        }
      },
      {
        id: 'srch-7',
        title: 'Search in a 2D matrix (sorted rows and columns).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Start at the top-right corner where values decrease to the left and increase downward. Each comparison eliminates an entire row or column, giving linear time in rows + columns.',
        sampleInput: 'mat = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], targets = 5, 20',
        sampleOutput: 'Found 5: true, Found 20: false',
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

bool searchMatrix(const vector<vector<int>>& mat, int target) {
    if (mat.empty() || mat[0].empty()) return false;
    int r = 0, c = (int)mat[0].size() - 1;
    while (r < (int)mat.size() && c >= 0) {
        if (mat[r][c] == target) return true;
        if (mat[r][c] > target) c--;
        else r++;
    }
    return false;
}

int main() {
    vector<vector<int>> mat = {
        {1, 4, 7, 11},
        {2, 5, 8, 12},
        {3, 6, 9, 16},
        {10, 13, 14, 17}
    };
    cout << boolalpha;
    cout << "Found 5: " << searchMatrix(mat, 5) << endl;
    cout << "Found 20: " << searchMatrix(mat, 20) << endl;
    return 0;
}`,
          java: `public class Main {
    public static boolean searchMatrix(int[][] mat, int target) {
        if (mat.length == 0 || mat[0].length == 0) return false;
        int r = 0, c = mat[0].length - 1;
        while (r < mat.length && c >= 0) {
            if (mat[r][c] == target) return true;
            if (mat[r][c] > target) c--;
            else r++;
        }
        return false;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 4, 7, 11},
            {2, 5, 8, 12},
            {3, 6, 9, 16},
            {10, 13, 14, 17}
        };
        System.out.println("Found 5: " + searchMatrix(mat, 5));
        System.out.println("Found 20: " + searchMatrix(mat, 20));
    }
}`,
          python: `def search_matrix(mat: list[list[int]], target: int) -> bool:
    if not mat or not mat[0]:
        return False
    r, c = 0, len(mat[0]) - 1
    while r < len(mat) and c >= 0:
        if mat[r][c] == target:
            return True
        if mat[r][c] > target:
            c -= 1
        else:
            r += 1
    return False


if __name__ == "__main__":
    mat = [
        [1, 4, 7, 11],
        [2, 5, 8, 12],
        [3, 6, 9, 16],
        [10, 13, 14, 17],
    ]
    print("Found 5:", search_matrix(mat, 5))
    print("Found 20:", search_matrix(mat, 20))`
        }
      },
      {
        id: 'srch-8',
        title: 'Find the minimum element in a rotated sorted array.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Compare arr[mid] with arr[high]. If arr[mid] > arr[high], the rotation pivot (minimum) must lie strictly to the right; otherwise it lies at mid or to the left.',
        sampleInput: 'arr[] = [4, 5, 6, 7, 0, 1, 2]',
        sampleOutput: '0',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int findMin(const vector<int>& arr) {
    int low = 0, high = (int)arr.size() - 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] > arr[high]) low = mid + 1;
        else high = mid;
    }
    return arr[low];
}

int main() {
    vector<int> arr = {4, 5, 6, 7, 0, 1, 2};
    cout << "Minimum element: " << findMin(arr) << endl;
    return 0;
}`,
          java: `public class Main {
    public static int findMin(int[] arr) {
        int low = 0, high = arr.length - 1;
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] > arr[high]) low = mid + 1;
            else high = mid;
        }
        return arr[low];
    }

    public static void main(String[] args) {
        int[] arr = {4, 5, 6, 7, 0, 1, 2};
        System.out.println("Minimum element: " + findMin(arr));
    }
}`,
          python: `def find_min(arr: list[int]) -> int:
    low, high = 0, len(arr) - 1
    while low < high:
        mid = low + (high - low) // 2
        if arr[mid] > arr[high]:
            low = mid + 1
        else:
            high = mid
    return arr[low]


if __name__ == "__main__":
    arr = [4, 5, 6, 7, 0, 1, 2]
    print("Minimum element:", find_min(arr))`
        }
      },
      {
        id: 'srch-9',
        title: 'Find the kth smallest/largest element in an array.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Maintain a bounded heap of size k: a max-heap keeps the k smallest elements so the top is the kth smallest, while a min-heap keeps the k largest elements so the top is the kth largest.',
        sampleInput: 'arr[] = [7, 10, 4, 3, 20, 15], k = 3',
        sampleOutput: '3rd smallest: 7, 3rd largest: 10',
        timeComplexity: 'O(n log k)',
        spaceComplexity: 'O(k)',
        solutions: {
          cpp: `#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int kthSmallest(const vector<int>& arr, int k) {
    priority_queue<int> maxHeap;
    for (int x : arr) {
        maxHeap.push(x);
        if ((int)maxHeap.size() > k) maxHeap.pop();
    }
    return maxHeap.top();
}

int kthLargest(const vector<int>& arr, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : arr) {
        minHeap.push(x);
        if ((int)minHeap.size() > k) minHeap.pop();
    }
    return minHeap.top();
}

int main() {
    vector<int> arr = {7, 10, 4, 3, 20, 15};
    int k = 3;
    cout << k << "rd smallest: " << kthSmallest(arr, k) << endl;
    cout << k << "rd largest: " << kthLargest(arr, k) << endl;
    return 0;
}`,
          java: `import java.util.Collections;
import java.util.PriorityQueue;

public class Main {
    public static int kthSmallest(int[] arr, int k) {
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        for (int x : arr) {
            maxHeap.offer(x);
            if (maxHeap.size() > k) maxHeap.poll();
        }
        return maxHeap.peek();
    }

    public static int kthLargest(int[] arr, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int x : arr) {
            minHeap.offer(x);
            if (minHeap.size() > k) minHeap.poll();
        }
        return minHeap.peek();
    }

    public static void main(String[] args) {
        int[] arr = {7, 10, 4, 3, 20, 15};
        int k = 3;
        System.out.println(k + "rd smallest: " + kthSmallest(arr, k));
        System.out.println(k + "rd largest: " + kthLargest(arr, k));
    }
}`,
          python: `import heapq


def kth_smallest(arr: list[int], k: int) -> int:
    max_heap = []
    for x in arr:
        heapq.heappush(max_heap, -x)
        if len(max_heap) > k:
            heapq.heappop(max_heap)
    return -max_heap[0]


def kth_largest(arr: list[int], k: int) -> int:
    min_heap = []
    for x in arr:
        heapq.heappush(min_heap, x)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return min_heap[0]


if __name__ == "__main__":
    arr = [7, 10, 4, 3, 20, 15]
    k = 3
    print(f"{k}rd smallest:", kth_smallest(arr, k))
    print(f"{k}rd largest:", kth_largest(arr, k))`
        }
      },
      {
        id: 'srch-10',
        title: 'Implement ternary search.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Ternary search divides a sorted range into three equal parts using two midpoints, mid1 and mid2, discarding two-thirds of the search space per iteration. Note that in practice binary search performs fewer comparisons on average.',
        sampleInput: 'arr[] = [1, 3, 5, 7, 9, 11, 13, 15], target = 11',
        sampleOutput: '5',
        timeComplexity: 'O(log₃ n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int ternarySearch(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int third = (high - low) / 3;
        int mid1 = low + third;
        int mid2 = high - third;
        if (arr[mid1] == target) return mid1;
        if (arr[mid2] == target) return mid2;
        if (target < arr[mid1]) high = mid1 - 1;
        else if (target > arr[mid2]) low = mid2 + 1;
        else {
            low = mid1 + 1;
            high = mid2 - 1;
        }
    }
    return -1;
}

int main() {
    vector<int> arr = {1, 3, 5, 7, 9, 11, 13, 15};
    int target = 11;
    cout << "Index of " << target << ": " << ternarySearch(arr, target) << endl;
    return 0;
}`,
          java: `public class Main {
    public static int ternarySearch(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int third = (high - low) / 3;
            int mid1 = low + third;
            int mid2 = high - third;
            if (arr[mid1] == target) return mid1;
            if (arr[mid2] == target) return mid2;
            if (target < arr[mid1]) high = mid1 - 1;
            else if (target > arr[mid2]) low = mid2 + 1;
            else {
                low = mid1 + 1;
                high = mid2 - 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {1, 3, 5, 7, 9, 11, 13, 15};
        int target = 11;
        System.out.println("Index of " + target + ": " + ternarySearch(arr, target));
    }
}`,
          python: `def ternary_search(arr: list[int], target: int) -> int:
    low, high = 0, len(arr) - 1
    while low <= high:
        third = (high - low) // 3
        mid1 = low + third
        mid2 = high - third
        if arr[mid1] == target:
            return mid1
        if arr[mid2] == target:
            return mid2
        if target < arr[mid1]:
            high = mid1 - 1
        elif target > arr[mid2]:
            low = mid2 + 1
        else:
            low = mid1 + 1
            high = mid2 - 1
    return -1


if __name__ == "__main__":
    arr = [1, 3, 5, 7, 9, 11, 13, 15]
    target = 11
    print(f"Index of {target}: {ternary_search(arr, target)}")`
        }
      },
      {
        id: 'srch-11',
        title: 'Find the ceiling and floor of a number in a sorted array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'The floor is the greatest element <= target and the ceiling is the smallest element >= target. During binary search, track the best candidate whenever the comparison condition is satisfied.',
        sampleInput: 'arr[] = [1, 2, 8, 10, 12, 19], target = 5',
        sampleOutput: 'Floor: 2, Ceiling: 8',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

pair<int, int> floorAndCeiling(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    int flr = -1, ceilVal = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return {arr[mid], arr[mid]};
        if (arr[mid] < target) {
            flr = arr[mid];
            low = mid + 1;
        } else {
            ceilVal = arr[mid];
            high = mid - 1;
        }
    }
    return {flr, ceilVal};
}

int main() {
    vector<int> arr = {1, 2, 8, 10, 12, 19};
    int target = 5;
    auto res = floorAndCeiling(arr, target);
    cout << "Floor: " << res.first << ", Ceiling: " << res.second << endl;
    return 0;
}`,
          java: `public class Main {
    public static int[] floorAndCeiling(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        int flr = -1, ceilVal = -1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) return new int[]{arr[mid], arr[mid]};
            if (arr[mid] < target) {
                flr = arr[mid];
                low = mid + 1;
            } else {
                ceilVal = arr[mid];
                high = mid - 1;
            }
        }
        return new int[]{flr, ceilVal};
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 8, 10, 12, 19};
        int target = 5;
        int[] res = floorAndCeiling(arr, target);
        System.out.println("Floor: " + res[0] + ", Ceiling: " + res[1]);
    }
}`,
          python: `def floor_and_ceiling(arr: list[int], target: int) -> tuple[int, int]:
    low, high = 0, len(arr) - 1
    flr, ceil_val = -1, -1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return arr[mid], arr[mid]
        if arr[mid] < target:
            flr = arr[mid]
            low = mid + 1
        else:
            ceil_val = arr[mid]
            high = mid - 1
    return flr, ceil_val


if __name__ == "__main__":
    arr = [1, 2, 8, 10, 12, 19]
    target = 5
    flr, ceil_val = floor_and_ceiling(arr, target)
    print(f"Floor: {flr}, Ceiling: {ceil_val}")`
        }
      },
      {
        id: 'srch-12',
        title: 'Count occurrences of a number in a sorted array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Find the first index >= target (lower bound) and the first index > target (upper bound) using binary search. Their difference gives the exact frequency in logarithmic time.',
        sampleInput: 'arr[] = [1, 2, 2, 2, 3, 4], target = 2',
        sampleOutput: '3',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int countOccurrences(const vector<int>& arr, int target) {
    auto low = lower_bound(arr.begin(), arr.end(), target);
    auto high = upper_bound(arr.begin(), arr.end(), target);
    return (int)(high - low);
}

int main() {
    vector<int> arr = {1, 2, 2, 2, 3, 4};
    int target = 2;
    cout << "Occurrences of " << target << ": " << countOccurrences(arr, target) << endl;
    return 0;
}`,
          java: `public class Main {
    private static int lowerBound(int[] arr, int target) {
        int low = 0, high = arr.length;
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] < target) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    private static int upperBound(int[] arr, int target) {
        int low = 0, high = arr.length;
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] <= target) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    public static int countOccurrences(int[] arr, int target) {
        return upperBound(arr, target) - lowerBound(arr, target);
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 2, 2, 3, 4};
        int target = 2;
        System.out.println("Occurrences of " + target + ": " + countOccurrences(arr, target));
    }
}`,
          python: `from bisect import bisect_left, bisect_right


def count_occurrences(arr: list[int], target: int) -> int:
    return bisect_right(arr, target) - bisect_left(arr, target)


if __name__ == "__main__":
    arr = [1, 2, 2, 2, 3, 4]
    target = 2
    print(f"Occurrences of {target}: {count_occurrences(arr, target)}")`
        }
      },
      {
        id: 'srch-13',
        title: 'Find the missing number using binary search.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Given a sorted array containing distinct integers from 0..n (or 1..n+1) with one missing, every element before the gap satisfies arr[i] == i. Binary search locates the first index where arr[i] > i.',
        sampleInput: 'arr[] = [0, 1, 2, 4, 5, 6]',
        sampleOutput: '3',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

// Assumes sorted distinct values from [0..n] with one number missing.
int findMissing(const vector<int>& arr) {
    int low = 0, high = (int)arr.size();
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == mid) low = mid + 1;
        else high = mid;
    }
    return low;
}

int main() {
    vector<int> arr = {0, 1, 2, 4, 5, 6};
    cout << "Missing number: " << findMissing(arr) << endl;
    return 0;
}`,
          java: `public class Main {
    // Assumes sorted distinct values from [0..n] with one number missing.
    public static int findMissing(int[] arr) {
        int low = 0, high = arr.length;
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == mid) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    public static void main(String[] args) {
        int[] arr = {0, 1, 2, 4, 5, 6};
        System.out.println("Missing number: " + findMissing(arr));
    }
}`,
          python: `def find_missing(arr: list[int]) -> int:
    # Assumes sorted distinct values from [0..n] with one number missing.
    low, high = 0, len(arr)
    while low < high:
        mid = low + (high - low) // 2
        if arr[mid] == mid:
            low = mid + 1
        else:
            high = mid
    return low


if __name__ == "__main__":
    arr = [0, 1, 2, 4, 5, 6]
    print("Missing number:", find_missing(arr))`
        }
      },
      {
        id: 'srch-14',
        title: 'Search an element in an infinite sorted array.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Since the length is unknown, exponentially expand the search bound (1, 2, 4, 8, ...) until arr[high] >= target. Once bracketed inside [low, high], perform standard binary search.',
        sampleInput: 'arr[] = [1, 3, 5, 7, 9, 12, 15, 18, 22, 27], target = 15',
        sampleOutput: '6',
        timeComplexity: 'O(log p) where p is target position',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int searchInfinite(const vector<int>& arr, int target) {
    int n = (int)arr.size();
    if (n == 0) return -1;
    int low = 0, high = 1;
    while (high < n && arr[high] < target) {
        low = high;
        high = min(n - 1, high * 2);
        if (low == high) break;
    }
    if (high >= n) high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> arr = {1, 3, 5, 7, 9, 12, 15, 18, 22, 27};
    int target = 15;
    cout << "Index of " << target << ": " << searchInfinite(arr, target) << endl;
    return 0;
}`,
          java: `public class Main {
    public static int searchInfinite(int[] arr, int target) {
        int n = arr.length;
        if (n == 0) return -1;
        int low = 0, high = 1;
        while (high < n && arr[high] < target) {
            low = high;
            high = Math.min(n - 1, high * 2);
            if (low == high) break;
        }
        if (high >= n) high = n - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {1, 3, 5, 7, 9, 12, 15, 18, 22, 27};
        int target = 15;
        System.out.println("Index of " + target + ": " + searchInfinite(arr, target));
    }
}`,
          python: `def search_infinite(arr: list[int], target: int) -> int:
    n = len(arr)
    if n == 0:
        return -1
    low, high = 0, 1
    while high < n and arr[high] < target:
        low = high
        high = min(n - 1, high * 2)
        if low == high:
            break
    high = min(high, n - 1)
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1


if __name__ == "__main__":
    arr = [1, 3, 5, 7, 9, 12, 15, 18, 22, 27]
    target = 15
    print(f"Index of {target}: {search_infinite(arr, target)}")`
        }
      },
      {
        id: 'srch-15',
        title: 'Find the position of an element in a sorted array using interpolation search.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Interpolation search estimates the probe position linearly based on the target value relative to arr[low] and arr[high]. On uniformly distributed data it achieves O(log log n) average time, though skewed data can degrade it to O(n).',
        sampleInput: 'arr[] = [10, 20, 30, 40, 50, 60, 70], target = 50',
        sampleOutput: '4',
        timeComplexity: 'O(log log n) average / O(n) worst',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int interpolationSearch(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high && target >= arr[low] && target <= arr[high]) {
        if (low == high) return arr[low] == target ? low : -1;
        int pos = low + (int)((long long)(target - arr[low]) * (high - low) / (arr[high] - arr[low]));
        if (arr[pos] == target) return pos;
        if (arr[pos] < target) low = pos + 1;
        else high = pos - 1;
    }
    return -1;
}

int main() {
    vector<int> arr = {10, 20, 30, 40, 50, 60, 70};
    int target = 50;
    cout << "Index of " << target << ": " << interpolationSearch(arr, target) << endl;
    return 0;
}`,
          java: `public class Main {
    public static int interpolationSearch(int[] arr, int target) {
        int low = 0, high = arr.length - 1;
        while (low <= high && target >= arr[low] && target <= arr[high]) {
            if (low == high) return arr[low] == target ? low : -1;
            int pos = low + (int)((long)(target - arr[low]) * (high - low) / (arr[high] - arr[low]));
            if (arr[pos] == target) return pos;
            if (arr[pos] < target) low = pos + 1;
            else high = pos - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50, 60, 70};
        int target = 50;
        System.out.println("Index of " + target + ": " + interpolationSearch(arr, target));
    }
}`,
          python: `def interpolation_search(arr: list[int], target: int) -> int:
    low, high = 0, len(arr) - 1
    while low <= high and arr[low] <= target <= arr[high]:
        if low == high:
            return low if arr[low] == target else -1
        pos = low + (target - arr[low]) * (high - low) // (arr[high] - arr[low])
        if arr[pos] == target:
            return pos
        if arr[pos] < target:
            low = pos + 1
        else:
            high = pos - 1
    return -1


if __name__ == "__main__":
    arr = [10, 20, 30, 40, 50, 60, 70]
    target = 50
    print(f"Index of {target}: {interpolation_search(arr, target)}")`
        }
      }
    ]
  },
  {
    id: 'sorting',
    order: 6,
    title: 'Sorting',
    icon: '⇅',
    description: 'Classic comparison sorts, linear sorts, stability, and Quickselect.',
    questions: [
      {
        id: 'sort-1',
        title: 'Implement Bubble Sort.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Bubble Sort repeatedly compares adjacent elements and swaps them when out of order, pushing the largest unsorted element to the end on each pass. An early-exit flag stops immediately if a pass makes no swaps, yielding O(n) on already-sorted input.',
        sampleInput: 'arr[] = [64, 34, 25, 12, 22, 11, 90]',
        sampleOutput: '[11, 12, 22, 25, 34, 64, 90]',
        timeComplexity: 'O(n²) worst / O(n) best',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = (int)arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

int main() {
    vector<int> arr = {64, 34, 25, 12, 22, 11, 90};
    bubbleSort(arr);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.Arrays;

public class Main {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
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
        int[] arr = {64, 34, 25, 12, 22, 11, 90};
        bubbleSort(arr);
        System.out.println("Sorted: " + Arrays.toString(arr));
    }
}`,
          python: `def bubble_sort(arr: list[int]) -> list[int]:
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr


if __name__ == "__main__":
    arr = [64, 34, 25, 12, 22, 11, 90]
    print("Sorted:", bubble_sort(arr))`
        }
      },
      {
        id: 'sort-2',
        title: 'Implement Selection Sort.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Selection Sort divides the array into sorted and unsorted portions, repeatedly finding the minimum element in the unsorted suffix and swapping it to the front. It makes at most n - 1 swaps, which is useful when writes are expensive.',
        sampleInput: 'arr[] = [64, 25, 12, 22, 11]',
        sampleOutput: '[11, 12, 22, 25, 64]',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void selectionSort(vector<int>& arr) {
    int n = (int)arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        swap(arr[i], arr[minIdx]);
    }
}

int main() {
    vector<int> arr = {64, 25, 12, 22, 11};
    selectionSort(arr);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.Arrays;

public class Main {
    public static void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) minIdx = j;
            }
            int temp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = temp;
        }
    }

    public static void main(String[] args) {
        int[] arr = {64, 25, 12, 22, 11};
        selectionSort(arr);
        System.out.println("Sorted: " + Arrays.toString(arr));
    }
}`,
          python: `def selection_sort(arr: list[int]) -> list[int]:
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr


if __name__ == "__main__":
    arr = [64, 25, 12, 22, 11]
    print("Sorted:", selection_sort(arr))`
        }
      },
      {
        id: 'sort-3',
        title: 'Implement Insertion Sort.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Insertion Sort builds the sorted prefix one element at a time by shifting larger elements rightward until the current key fits in its correct position. It is stable, in-place, and very fast on small or nearly sorted arrays.',
        sampleInput: 'arr[] = [12, 11, 13, 5, 6]',
        sampleOutput: '[5, 6, 11, 12, 13]',
        timeComplexity: 'O(n²) worst / O(n) best',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& arr) {
    for (int i = 1; i < (int)arr.size(); i++) {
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
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.Arrays;

public class Main {
    public static void insertionSort(int[] arr) {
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
        insertionSort(arr);
        System.out.println("Sorted: " + Arrays.toString(arr));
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


if __name__ == "__main__":
    arr = [12, 11, 13, 5, 6]
    print("Sorted:", insertion_sort(arr))`
        }
      },
      {
        id: 'sort-4',
        title: 'Implement Merge Sort.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Merge Sort uses divide-and-conquer to recursively split the array into halves, sort each half, and merge the two sorted halves stably. It guarantees O(n log n) time in all cases at the cost of O(n) auxiliary space.',
        sampleInput: 'arr[] = [38, 27, 43, 3, 9, 82, 10]',
        sampleOutput: '[3, 9, 10, 27, 38, 43, 82]',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

void merge(vector<int>& arr, int low, int mid, int high) {
    vector<int> temp;
    temp.reserve(high - low + 1);
    int i = low, j = mid + 1;
    while (i <= mid && j <= high) {
        if (arr[i] <= arr[j]) temp.push_back(arr[i++]);
        else temp.push_back(arr[j++]);
    }
    while (i <= mid) temp.push_back(arr[i++]);
    while (j <= high) temp.push_back(arr[j++]);
    for (int k = 0; k < (int)temp.size(); k++) arr[low + k] = temp[k];
}

void mergeSort(vector<int>& arr, int low, int high) {
    if (low >= high) return;
    int mid = low + (high - low) / 2;
    mergeSort(arr, low, mid);
    mergeSort(arr, mid + 1, high);
    merge(arr, low, mid, high);
}

int main() {
    vector<int> arr = {38, 27, 43, 3, 9, 82, 10};
    if (!arr.empty()) mergeSort(arr, 0, (int)arr.size() - 1);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.Arrays;

public class Main {
    public static void mergeSort(int[] arr, int low, int high) {
        if (low >= high) return;
        int mid = low + (high - low) / 2;
        mergeSort(arr, low, mid);
        mergeSort(arr, mid + 1, high);
        merge(arr, low, mid, high);
    }

    private static void merge(int[] arr, int low, int mid, int high) {
        int[] temp = new int[high - low + 1];
        int i = low, j = mid + 1, k = 0;
        while (i <= mid && j <= high) {
            if (arr[i] <= arr[j]) temp[k++] = arr[i++];
            else temp[k++] = arr[j++];
        }
        while (i <= mid) temp[k++] = arr[i++];
        while (j <= high) temp[k++] = arr[j++];
        System.arraycopy(temp, 0, arr, low, temp.length);
    }

    public static void main(String[] args) {
        int[] arr = {38, 27, 43, 3, 9, 82, 10};
        if (arr.length > 0) mergeSort(arr, 0, arr.length - 1);
        System.out.println("Sorted: " + Arrays.toString(arr));
    }
}`,
          python: `def merge_sort(arr: list[int]) -> list[int]:
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    merged = []
    i = j = 0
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
    arr = [38, 27, 43, 3, 9, 82, 10]
    print("Sorted:", merge_sort(arr))`
        }
      },
      {
        id: 'sort-5',
        title: 'Implement Quick Sort.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Quick Sort partitions the array around a pivot so smaller elements move left and larger elements move right, then recursively sorts both sides. It is fast and in-place in practice, averaging O(n log n) time.',
        sampleInput: 'arr[] = [10, 7, 8, 9, 1, 5]',
        sampleOutput: '[1, 5, 7, 8, 9, 10]',
        timeComplexity: 'O(n log n) average / O(n²) worst',
        spaceComplexity: 'O(log n)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) swap(arr[i++], arr[j]);
    }
    swap(arr[i], arr[high]);
    return i;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low >= high) return;
    int p = partition(arr, low, high);
    quickSort(arr, low, p - 1);
    quickSort(arr, p + 1, high);
}

int main() {
    vector<int> arr = {10, 7, 8, 9, 1, 5};
    if (!arr.empty()) quickSort(arr, 0, (int)arr.size() - 1);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.Arrays;

public class Main {
    public static void quickSort(int[] arr, int low, int high) {
        if (low >= high) return;
        int p = partition(arr, low, high);
        quickSort(arr, low, p - 1);
        quickSort(arr, p + 1, high);
    }

    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
                i++;
            }
        }
        int temp = arr[i];
        arr[i] = arr[high];
        arr[high] = temp;
        return i;
    }

    public static void main(String[] args) {
        int[] arr = {10, 7, 8, 9, 1, 5};
        if (arr.length > 0) quickSort(arr, 0, arr.length - 1);
        System.out.println("Sorted: " + Arrays.toString(arr));
    }
}`,
          python: `def quick_sort(arr: list[int], low: int = 0, high: int | None = None) -> list[int]:
    if high is None:
        high = len(arr) - 1
    if low < high:
        pivot = arr[high]
        i = low
        for j in range(low, high):
            if arr[j] <= pivot:
                arr[i], arr[j] = arr[j], arr[i]
                i += 1
        arr[i], arr[high] = arr[high], arr[i]
        quick_sort(arr, low, i - 1)
        quick_sort(arr, i + 1, high)
    return arr


if __name__ == "__main__":
    arr = [10, 7, 8, 9, 1, 5]
    print("Sorted:", quick_sort(arr))`
        }
      },
      {
        id: 'sort-6',
        title: 'Implement Heap Sort.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Heap Sort first transforms the array into a max-heap in O(n) time, then repeatedly swaps the maximum element at index 0 to the end of the unsorted suffix and sifts down. It guarantees O(n log n) time with O(1) extra space.',
        sampleInput: 'arr[] = [12, 11, 13, 5, 6, 7]',
        sampleOutput: '[5, 6, 7, 11, 12, 13]',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void heapify(vector<int>& arr, int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && arr[l] > arr[largest]) largest = l;
    if (r < n && arr[r] > arr[largest]) largest = r;
    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(vector<int>& arr) {
    int n = (int)arr.size();
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}

int main() {
    vector<int> arr = {12, 11, 13, 5, 6, 7};
    heapSort(arr);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.Arrays;

public class Main {
    private static void heapify(int[] arr, int n, int i) {
        int largest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && arr[l] > arr[largest]) largest = l;
        if (r < n && arr[r] > arr[largest]) largest = r;
        if (largest != i) {
            int temp = arr[i];
            arr[i] = arr[largest];
            arr[largest] = temp;
            heapify(arr, n, largest);
        }
    }

    public static void heapSort(int[] arr) {
        int n = arr.length;
        for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
        for (int i = n - 1; i > 0; i--) {
            int temp = arr[0];
            arr[0] = arr[i];
            arr[i] = temp;
            heapify(arr, i, 0);
        }
    }

    public static void main(String[] args) {
        int[] arr = {12, 11, 13, 5, 6, 7};
        heapSort(arr);
        System.out.println("Sorted: " + Arrays.toString(arr));
    }
}`,
          python: `def heap_sort(arr: list[int]) -> list[int]:
    n = len(arr)

    def heapify(size: int, i: int) -> None:
        largest = i
        l, r = 2 * i + 1, 2 * i + 2
        if l < size and arr[l] > arr[largest]:
            largest = l
        if r < size and arr[r] > arr[largest]:
            largest = r
        if largest != i:
            arr[i], arr[largest] = arr[largest], arr[i]
            heapify(size, largest)

    for i in range(n // 2 - 1, -1, -1):
        heapify(n, i)
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(i, 0)
    return arr


if __name__ == "__main__":
    arr = [12, 11, 13, 5, 6, 7]
    print("Sorted:", heap_sort(arr))`
        }
      },
      {
        id: 'sort-7',
        title: 'Implement Counting Sort.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Counting Sort counts the occurrences of each integer within a known range [min, max], computes prefix sums to determine output positions, and places elements backward to remain stable.',
        sampleInput: 'arr[] = [4, 2, -1, 8, 3, 3, 1]',
        sampleOutput: '[-1, 1, 2, 3, 3, 4, 8]',
        timeComplexity: 'O(n + k)',
        spaceComplexity: 'O(n + k)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

vector<int> countingSort(const vector<int>& arr) {
    if (arr.empty()) return {};
    int minVal = *min_element(arr.begin(), arr.end());
    int maxVal = *max_element(arr.begin(), arr.end());
    int range = maxVal - minVal + 1;
    vector<int> count(range, 0), out(arr.size());
    for (int x : arr) count[x - minVal]++;
    for (int i = 1; i < range; i++) count[i] += count[i - 1];
    for (int i = (int)arr.size() - 1; i >= 0; i--) {
        out[--count[arr[i] - minVal]] = arr[i];
    }
    return out;
}

int main() {
    vector<int> arr = {4, 2, -1, 8, 3, 3, 1};
    vector<int> sorted = countingSort(arr);
    cout << "Sorted: ";
    for (int x : sorted) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.Arrays;

public class Main {
    public static int[] countingSort(int[] arr) {
        if (arr.length == 0) return arr;
        int minVal = arr[0], maxVal = arr[0];
        for (int x : arr) {
            if (x < minVal) minVal = x;
            if (x > maxVal) maxVal = x;
        }
        int range = maxVal - minVal + 1;
        int[] count = new int[range];
        int[] out = new int[arr.length];
        for (int x : arr) count[x - minVal]++;
        for (int i = 1; i < range; i++) count[i] += count[i - 1];
        for (int i = arr.length - 1; i >= 0; i--) {
            out[--count[arr[i] - minVal]] = arr[i];
        }
        return out;
    }

    public static void main(String[] args) {
        int[] arr = {4, 2, -1, 8, 3, 3, 1};
        System.out.println("Sorted: " + Arrays.toString(countingSort(arr)));
    }
}`,
          python: `def counting_sort(arr: list[int]) -> list[int]:
    if not arr:
        return []
    min_val, max_val = min(arr), max(arr)
    size = max_val - min_val + 1
    count = [0] * size
    out = [0] * len(arr)
    for x in arr:
        count[x - min_val] += 1
    for i in range(1, size):
        count[i] += count[i - 1]
    for x in reversed(arr):
        count[x - min_val] -= 1
        out[count[x - min_val]] = x
    return out


if __name__ == "__main__":
    arr = [4, 2, -1, 8, 3, 3, 1]
    print("Sorted:", counting_sort(arr))`
        }
      },
      {
        id: 'sort-8',
        title: 'Implement Radix Sort.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Radix Sort processes non-negative integers digit by digit from least significant to most significant using a stable counting sort per digit pass. Because each pass is stable, earlier digit ordering is preserved.',
        sampleInput: 'arr[] = [170, 45, 75, 90, 802, 24, 2, 66]',
        sampleOutput: '[2, 24, 45, 66, 75, 90, 170, 802]',
        timeComplexity: 'O(d · (n + b))',
        spaceComplexity: 'O(n + b)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void countingPass(vector<int>& arr, int exp) {
    int n = (int)arr.size();
    vector<int> out(n), count(10, 0);
    for (int x : arr) count[(x / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--) {
        int d = (arr[i] / exp) % 10;
        out[--count[d]] = arr[i];
    }
    arr.swap(out);
}

void radixSort(vector<int>& arr) {
    if (arr.empty()) return;
    int maxVal = *max_element(arr.begin(), arr.end());
    for (int exp = 1; maxVal / exp > 0; exp *= 10) countingPass(arr, exp);
}

int main() {
    vector<int> arr = {170, 45, 75, 90, 802, 24, 2, 66};
    radixSort(arr);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.Arrays;

public class Main {
    private static void countingPass(int[] arr, int exp) {
        int n = arr.length;
        int[] out = new int[n];
        int[] count = new int[10];
        for (int x : arr) count[(x / exp) % 10]++;
        for (int i = 1; i < 10; i++) count[i] += count[i - 1];
        for (int i = n - 1; i >= 0; i--) {
            int d = (arr[i] / exp) % 10;
            out[--count[d]] = arr[i];
        }
        System.arraycopy(out, 0, arr, 0, n);
    }

    public static void radixSort(int[] arr) {
        if (arr.length == 0) return;
        int maxVal = arr[0];
        for (int x : arr) if (x > maxVal) maxVal = x;
        for (int exp = 1; maxVal / exp > 0; exp *= 10) countingPass(arr, exp);
    }

    public static void main(String[] args) {
        int[] arr = {170, 45, 75, 90, 802, 24, 2, 66};
        radixSort(arr);
        System.out.println("Sorted: " + Arrays.toString(arr));
    }
}`,
          python: `def radix_sort(arr: list[int]) -> list[int]:
    if not arr:
        return arr
    max_val = max(arr)
    exp = 1
    while max_val // exp > 0:
        out = [0] * len(arr)
        count = [0] * 10
        for x in arr:
            count[(x // exp) % 10] += 1
        for i in range(1, 10):
            count[i] += count[i - 1]
        for x in reversed(arr):
            d = (x // exp) % 10
            count[d] -= 1
            out[count[d]] = x
        arr = out
        exp *= 10
    return arr


if __name__ == "__main__":
    arr = [170, 45, 75, 90, 802, 24, 2, 66]
    print("Sorted:", radix_sort(arr))`
        }
      },
      {
        id: 'sort-9',
        title: 'Implement Bucket Sort.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Bucket Sort distributes elements into n evenly spaced buckets (ideal for uniform floats in [0, 1)), sorts each individual bucket, and concatenates the buckets in order.',
        sampleInput: 'arr[] = [0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434]',
        sampleOutput: '[0.1234, 0.3434, 0.565, 0.656, 0.665, 0.897]',
        timeComplexity: 'O(n + k) average / O(n²) worst',
        spaceComplexity: 'O(n + k)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void bucketSort(vector<double>& arr) {
    int n = (int)arr.size();
    if (n <= 1) return;
    vector<vector<double>> buckets(n);
    for (double x : arr) {
        int idx = min(n - 1, (int)(n * x));
        buckets[idx].push_back(x);
    }
    int k = 0;
    for (auto& b : buckets) {
        sort(b.begin(), b.end());
        for (double x : b) arr[k++] = x;
    }
}

int main() {
    vector<double> arr = {0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434};
    bucketSort(arr);
    cout << "Sorted: ";
    for (double x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void bucketSort(double[] arr) {
        int n = arr.length;
        if (n <= 1) return;
        List<List<Double>> buckets = new ArrayList<>();
        for (int i = 0; i < n; i++) buckets.add(new ArrayList<>());
        for (double x : arr) {
            int idx = Math.min(n - 1, (int)(n * x));
            buckets.get(idx).add(x);
        }
        int k = 0;
        for (List<Double> b : buckets) {
            Collections.sort(b);
            for (double x : b) arr[k++] = x;
        }
    }

    public static void main(String[] args) {
        double[] arr = {0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434};
        bucketSort(arr);
        System.out.println("Sorted: " + Arrays.toString(arr));
    }
}`,
          python: `def bucket_sort(arr: list[float]) -> list[float]:
    n = len(arr)
    if n <= 1:
        return arr
    buckets = [[] for _ in range(n)]
    for x in arr:
        idx = min(n - 1, int(n * x))
        buckets[idx].append(x)
    out = []
    for b in buckets:
        b.sort()
        out.extend(b)
    return out


if __name__ == "__main__":
    arr = [0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434]
    print("Sorted:", bucket_sort(arr))`
        }
      },
      {
        id: 'sort-10',
        title: 'What is a stable sorting algorithm? Give examples.',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'A sorting algorithm is stable if equal keys retain their original relative order after sorting. Stable sorts include Merge Sort, Insertion Sort, Bubble Sort, Counting Sort, Radix Sort, and Timsort; unstable sorts include standard Quick Sort, Heap Sort, and Selection Sort.',
        sampleInput: 'items = [(2, "Bob"), (1, "Alice"), (2, "Carol"), (1, "Dave")]',
        sampleOutput: '1: Alice, 1: Dave, 2: Bob, 2: Carol',
        timeComplexity: 'O(n log n) typical (stable_sort)',
        spaceComplexity: 'O(n) typical (stable_sort)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Item {
    int score;
    string name;
};

void demoStableSort(vector<Item>& items) {
    // Preserves relative order when scores are tied.
    stable_sort(items.begin(), items.end(), [](const Item& a, const Item& b) {
        return a.score < b.score;
    });
}

int main() {
    vector<Item> items = {{2, "Bob"}, {1, "Alice"}, {2, "Carol"}, {1, "Dave"}};
    demoStableSort(items);
    for (const auto& item : items) {
        cout << item.score << ": " << item.name << endl;
    }
    return 0;
}`,
          java: `import java.util.Arrays;
import java.util.Comparator;

public class Main {
    static class Item {
        int score;
        String name;

        Item(int score, String name) {
            this.score = score;
            this.name = name;
        }
    }

    public static void demoStableSort(Item[] items) {
        // Arrays.sort for objects uses Timsort, which is stable.
        Arrays.sort(items, Comparator.comparingInt(item -> item.score));
    }

    public static void main(String[] args) {
        Item[] items = {
            new Item(2, "Bob"),
            new Item(1, "Alice"),
            new Item(2, "Carol"),
            new Item(1, "Dave")
        };
        demoStableSort(items);
        for (Item item : items) {
            System.out.println(item.score + ": " + item.name);
        }
    }
}`,
          python: `def demo_stable_sort(items: list[tuple[int, str]]) -> list[tuple[int, str]]:
    # Python's Timsort is guaranteed stable: ties keep input order.
    return sorted(items, key=lambda item: item[0])


if __name__ == "__main__":
    items = [(2, "Bob"), (1, "Alice"), (2, "Carol"), (1, "Dave")]
    for score, name in demo_stable_sort(items):
        print(f"{score}: {name}")`
        }
      },
      {
        id: 'sort-11',
        title: 'Compare the time and space complexity of all sorting algorithms.',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Comparison sorts are lower-bounded by Ω(n log n) in the worst case: Merge Sort (O(n log n) time, O(n) space, stable), Heap Sort (O(n log n), O(1), unstable), Quick Sort (O(n log n) avg / O(n²) worst, O(log n), unstable). Quadratic sorts (Bubble, Selection, Insertion) take O(n²) time and O(1) space. Non-comparison sorts achieve linear time for restricted keys: Counting O(n+k), Radix O(d(n+b)), Bucket O(n+k) avg.',
        sampleInput: '9 sorting algorithms (Bubble, Selection, Insertion, Merge, Quick, Heap, Counting, Radix, Bucket)',
        sampleOutput:
          'Merge: O(n log n) / O(n) / Stable | Quick: O(n log n) avg, O(n^2) worst / O(log n) / Unstable | Heap: O(n log n) / O(1) / Unstable | Counting: O(n+k) / O(n+k) / Stable | Radix: O(d(n+b)) / O(n+b) / Stable',
        timeComplexity: 'O(n) to O(n²)',
        spaceComplexity: 'O(1) to O(n + k)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct SortInfo {
    string name;
    string best;
    string avg;
    string worst;
    string space;
    string stable;
};

int main() {
    vector<SortInfo> table = {
        {"Bubble Sort",    "O(n)",      "O(n^2)",    "O(n^2)",    "O(1)",     "Yes"},
        {"Selection Sort", "O(n^2)",    "O(n^2)",    "O(n^2)",    "O(1)",     "No"},
        {"Insertion Sort", "O(n)",      "O(n^2)",    "O(n^2)",    "O(1)",     "Yes"},
        {"Merge Sort",     "O(n logn)", "O(n logn)", "O(n logn)", "O(n)",     "Yes"},
        {"Quick Sort",     "O(n logn)", "O(n logn)", "O(n^2)",    "O(log n)", "No"},
        {"Heap Sort",      "O(n logn)", "O(n logn)", "O(n logn)", "O(1)",     "No"},
        {"Counting Sort",  "O(n+k)",    "O(n+k)",    "O(n+k)",    "O(n+k)",   "Yes"},
        {"Radix Sort",     "O(d(n+b))", "O(d(n+b))", "O(d(n+b))", "O(n+b)",   "Yes"},
        {"Bucket Sort",    "O(n+k)",    "O(n+k)",    "O(n^2)",    "O(n+k)",   "Yes"}
    };
    cout << "Algorithm      | Best      | Avg       | Worst     | Space    | Stable" << endl;
    for (const auto& r : table) {
        cout << r.name << " | " << r.best << " | " << r.avg << " | "
             << r.worst << " | " << r.space << " | " << r.stable << endl;
    }
    return 0;
}`,
          java: `public class Main {
    static class SortInfo {
        String name, best, avg, worst, space, stable;

        SortInfo(String name, String best, String avg, String worst, String space, String stable) {
            this.name = name;
            this.best = best;
            this.avg = avg;
            this.worst = worst;
            this.space = space;
            this.stable = stable;
        }
    }

    public static void main(String[] args) {
        SortInfo[] table = {
            new SortInfo("Bubble Sort",    "O(n)",      "O(n^2)",    "O(n^2)",    "O(1)",     "Yes"),
            new SortInfo("Selection Sort", "O(n^2)",    "O(n^2)",    "O(n^2)",    "O(1)",     "No"),
            new SortInfo("Insertion Sort", "O(n)",      "O(n^2)",    "O(n^2)",    "O(1)",     "Yes"),
            new SortInfo("Merge Sort",     "O(n logn)", "O(n logn)", "O(n logn)", "O(n)",     "Yes"),
            new SortInfo("Quick Sort",     "O(n logn)", "O(n logn)", "O(n^2)",    "O(log n)", "No"),
            new SortInfo("Heap Sort",      "O(n logn)", "O(n logn)", "O(n logn)", "O(1)",     "No"),
            new SortInfo("Counting Sort",  "O(n+k)",    "O(n+k)",    "O(n+k)",    "O(n+k)",   "Yes"),
            new SortInfo("Radix Sort",     "O(d(n+b))", "O(d(n+b))", "O(d(n+b))", "O(n+b)",   "Yes"),
            new SortInfo("Bucket Sort",    "O(n+k)",    "O(n+k)",    "O(n^2)",    "O(n+k)",   "Yes")
        };
        System.out.printf("%-15s | %-9s | %-9s | %-9s | %-8s | %s%n",
            "Algorithm", "Best", "Avg", "Worst", "Space", "Stable");
        for (SortInfo r : table) {
            System.out.printf("%-15s | %-9s | %-9s | %-9s | %-8s | %s%n",
                r.name, r.best, r.avg, r.worst, r.space, r.stable);
        }
    }
}`,
          python: `SORT_COMPLEXITIES = {
    "Bubble":    ("O(n)", "O(n^2)", "O(n^2)", "O(1)", True),
    "Selection": ("O(n^2)", "O(n^2)", "O(n^2)", "O(1)", False),
    "Insertion": ("O(n)", "O(n^2)", "O(n^2)", "O(1)", True),
    "Merge":     ("O(n log n)", "O(n log n)", "O(n log n)", "O(n)", True),
    "Quick":     ("O(n log n)", "O(n log n)", "O(n^2)", "O(log n)", False),
    "Heap":      ("O(n log n)", "O(n log n)", "O(n log n)", "O(1)", False),
    "Counting":  ("O(n+k)", "O(n+k)", "O(n+k)", "O(n+k)", True),
    "Radix":     ("O(d(n+b))", "O(d(n+b))", "O(d(n+b))", "O(n+b)", True),
    "Bucket":    ("O(n+k)", "O(n+k)", "O(n^2)", "O(n+k)", True),
}


if __name__ == "__main__":
    print(f"{'Algorithm':<10} | {'Best':<10} | {'Avg':<10} | {'Worst':<10} | {'Space':<8} | Stable")
    for name, (best, avg, worst, space, stable) in SORT_COMPLEXITIES.items():
        print(f"{name:<10} | {best:<10} | {avg:<10} | {worst:<10} | {space:<8} | {stable}")`
        }
      },
      {
        id: 'sort-12',
        title: 'Sort an array using a custom comparator.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Custom comparators define arbitrary ordering rules (for example, sorting integers by absolute value ascending, breaking ties by numeric value descending). Pass a lambda or comparator function directly to the standard library sort.',
        sampleInput: 'arr[] = [-3, 1, -2, 2, 3, 0, -1]',
        sampleOutput: '[0, 1, -1, 2, -2, 3, -3]',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(log n) to O(n)',
        solutions: {
          cpp: `#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

void customSort(vector<int>& arr) {
    sort(arr.begin(), arr.end(), [](int a, int b) {
        if (abs(a) != abs(b)) return abs(a) < abs(b);
        return a > b;
    });
}

int main() {
    vector<int> arr = {-3, 1, -2, 2, 3, 0, -1};
    customSort(arr);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.Arrays;

public class Main {
    public static void customSort(Integer[] arr) {
        Arrays.sort(arr, (a, b) -> {
            int cmp = Integer.compare(Math.abs(a), Math.abs(b));
            return cmp != 0 ? cmp : Integer.compare(b, a);
        });
    }

    public static void main(String[] args) {
        Integer[] arr = {-3, 1, -2, 2, 3, 0, -1};
        customSort(arr);
        System.out.println("Sorted: " + Arrays.toString(arr));
    }
}`,
          python: `def custom_sort(arr: list[int]) -> list[int]:
    return sorted(arr, key=lambda x: (abs(x), -x))


if __name__ == "__main__":
    arr = [-3, 1, -2, 2, 3, 0, -1]
    print("Sorted:", custom_sort(arr))`
        }
      },
      {
        id: 'sort-13',
        title: 'Find the kth smallest element using Quickselect.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Quickselect partitions the array around a pivot just like Quick Sort, but only recurses into the side containing index k - 1. This reduces expected work to a geometric series summing to O(n).',
        sampleInput: 'arr[] = [7, 10, 4, 3, 20, 15], k = 3',
        sampleOutput: '7',
        timeComplexity: 'O(n) average / O(n²) worst',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high], i = low;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) swap(arr[i++], arr[j]);
    }
    swap(arr[i], arr[high]);
    return i;
}

int quickselect(vector<int>& arr, int k) {
    int target = k - 1, low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int p = partition(arr, low, high);
        if (p == target) return arr[p];
        if (p < target) low = p + 1;
        else high = p - 1;
    }
    return -1;
}

int main() {
    vector<int> arr = {7, 10, 4, 3, 20, 15};
    int k = 3;
    cout << k << "rd smallest: " << quickselect(arr, k) << endl;
    return 0;
}`,
          java: `public class Main {
    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high], i = low;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
                i++;
            }
        }
        int temp = arr[i];
        arr[i] = arr[high];
        arr[high] = temp;
        return i;
    }

    public static int quickselect(int[] arr, int k) {
        int target = k - 1, low = 0, high = arr.length - 1;
        while (low <= high) {
            int p = partition(arr, low, high);
            if (p == target) return arr[p];
            if (p < target) low = p + 1;
            else high = p - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {7, 10, 4, 3, 20, 15};
        int k = 3;
        System.out.println(k + "rd smallest: " + quickselect(arr, k));
    }
}`,
          python: `def quickselect(arr: list[int], k: int) -> int:
    target = k - 1
    low, high = 0, len(arr) - 1
    while low <= high:
        pivot = arr[high]
        i = low
        for j in range(low, high):
            if arr[j] <= pivot:
                arr[i], arr[j] = arr[j], arr[i]
                i += 1
        arr[i], arr[high] = arr[high], arr[i]
        if i == target:
            return arr[i]
        if i < target:
            low = i + 1
        else:
            high = i - 1
    return -1


if __name__ == "__main__":
    arr = [7, 10, 4, 3, 20, 15]
    k = 3
    print(f"{k}rd smallest:", quickselect(arr, k))`
        }
      },
      {
        id: 'sort-14',
        title: 'Sort a nearly sorted array (each element is at most k away).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Maintain a min-heap of size k + 1. Since the smallest remaining element is always within the next k + 1 entries, repeatedly popping the minimum and pushing the next element sorts the array in O(n log k) time.',
        sampleInput: 'arr[] = [6, 5, 3, 2, 8, 10, 9], k = 3',
        sampleOutput: '[2, 3, 5, 6, 8, 9, 10]',
        timeComplexity: 'O(n log k)',
        spaceComplexity: 'O(k)',
        solutions: {
          cpp: `#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

void sortKSorted(vector<int>& arr, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    int idx = 0;
    for (int x : arr) {
        minHeap.push(x);
        if ((int)minHeap.size() > k) {
            arr[idx++] = minHeap.top();
            minHeap.pop();
        }
    }
    while (!minHeap.empty()) {
        arr[idx++] = minHeap.top();
        minHeap.pop();
    }
}

int main() {
    vector<int> arr = {6, 5, 3, 2, 8, 10, 9};
    int k = 3;
    sortKSorted(arr, k);
    cout << "Sorted: ";
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.Arrays;
import java.util.PriorityQueue;

public class Main {
    public static void sortKSorted(int[] arr, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        int idx = 0;
        for (int x : arr) {
            minHeap.offer(x);
            if (minHeap.size() > k) arr[idx++] = minHeap.poll();
        }
        while (!minHeap.isEmpty()) arr[idx++] = minHeap.poll();
    }

    public static void main(String[] args) {
        int[] arr = {6, 5, 3, 2, 8, 10, 9};
        int k = 3;
        sortKSorted(arr, k);
        System.out.println("Sorted: " + Arrays.toString(arr));
    }
}`,
          python: `import heapq


def sort_k_sorted(arr: list[int], k: int) -> list[int]:
    min_heap = []
    out = []
    for x in arr:
        heapq.heappush(min_heap, x)
        if len(min_heap) > k:
            out.append(heapq.heappop(min_heap))
    while min_heap:
        out.append(heapq.heappop(min_heap))
    return out


if __name__ == "__main__":
    arr = [6, 5, 3, 2, 8, 10, 9]
    k = 3
    print("Sorted:", sort_k_sorted(arr, k))`
        }
      },
      {
        id: 'sort-15',
        title: 'Sort an array of strings by length.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Use a stable sort keyed on string length so strings of the same length preserve their original relative order (or optionally break ties lexicographically).',
        sampleInput: 'words[] = ["apple", "hi", "banana", "dog", "cat", "a"]',
        sampleOutput: '["a", "hi", "dog", "cat", "apple", "banana"]',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

void sortByLength(vector<string>& words) {
    stable_sort(words.begin(), words.end(), [](const string& a, const string& b) {
        return a.size() < b.size();
    });
}

int main() {
    vector<string> words = {"apple", "hi", "banana", "dog", "cat", "a"};
    sortByLength(words);
    cout << "Sorted: ";
    for (const string& w : words) cout << w << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.Arrays;
import java.util.Comparator;

public class Main {
    public static void sortByLength(String[] words) {
        Arrays.sort(words, Comparator.comparingInt(String::length));
    }

    public static void main(String[] args) {
        String[] words = {"apple", "hi", "banana", "dog", "cat", "a"};
        sortByLength(words);
        System.out.println("Sorted: " + Arrays.toString(words));
    }
}`,
          python: `def sort_by_length(words: list[str]) -> list[str]:
    return sorted(words, key=len)


if __name__ == "__main__":
    words = ["apple", "hi", "banana", "dog", "cat", "a"]
    print("Sorted:", sort_by_length(words))`
        }
      }
    ]
  }
];
