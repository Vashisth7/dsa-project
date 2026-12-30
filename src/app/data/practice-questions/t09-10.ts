import { PracticeTopicGroup } from './types';

export const TOPICS_09_10: PracticeTopicGroup[] = [
  {
    id: 'sliding-window',
    order: 9,
    title: 'Sliding Window',
    icon: '▭',
    description: 'Fixed and variable windows for substrings, anagrams, and subarrays.',
    questions: [
      {
        id: 'sw-1',
        title: 'Find the maximum sum subarray of size k.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Maintain a fixed-size window sum over the first k elements. As the window slides right by one step, add the incoming element and subtract the outgoing element, updating the maximum.',
        sampleInput: 'arr = [2, 1, 5, 1, 3, 2], k = 3',
        sampleOutput: '9',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxSumSubarray(const vector<int>& arr, int k) {
    int n = arr.size();
    if (k <= 0 || k > n) return 0;

    int windowSum = 0;
    for (int i = 0; i < k; ++i) windowSum += arr[i];

    int maxSum = windowSum;
    for (int i = k; i < n; ++i) {
        windowSum += arr[i] - arr[i - k];
        maxSum = max(maxSum, windowSum);
    }
    return maxSum;
}

int main() {
    vector<int> arr = {2, 1, 5, 1, 3, 2};
    int k = 3;
    cout << maxSumSubarray(arr, k) << endl;
    return 0;
}`,
          java: `public class Main {
    static int maxSumSubarray(int[] arr, int k) {
        int n = arr.length;
        if (k <= 0 || k > n) return 0;

        int windowSum = 0;
        for (int i = 0; i < k; i++) windowSum += arr[i];

        int maxSum = windowSum;
        for (int i = k; i < n; i++) {
            windowSum += arr[i] - arr[i - k];
            maxSum = Math.max(maxSum, windowSum);
        }
        return maxSum;
    }

    public static void main(String[] args) {
        int[] arr = {2, 1, 5, 1, 3, 2};
        int k = 3;
        System.out.println(maxSumSubarray(arr, k));
    }
}`,
          python: `def max_sum_subarray(arr, k):
    if k <= 0 or k > len(arr):
        return 0

    window_sum = sum(arr[:k])
    max_sum = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]
        max_sum = max(max_sum, window_sum)
    return max_sum


if __name__ == "__main__":
    arr = [2, 1, 5, 1, 3, 2]
    k = 3
    print(max_sum_subarray(arr, k))`,
        },
      },
      {
        id: 'sw-2',
        title: 'Find the smallest subarray with sum greater than a given value.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'For arrays of non-negative numbers, expand the right pointer until the window sum exceeds x, then shrink from the left as much as possible while keeping the sum strictly greater than x.',
        sampleInput: 'arr = [1, 4, 45, 6, 0, 19], x = 51',
        sampleOutput: '3',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int smallestSubarrayWithSum(const vector<int>& arr, int x) {
    int n = arr.size(), minLen = n + 1;
    int sum = 0, left = 0;

    for (int right = 0; right < n; ++right) {
        sum += arr[right];
        while (sum > x) {
            minLen = min(minLen, right - left + 1);
            sum -= arr[left++];
        }
    }
    return minLen == n + 1 ? 0 : minLen;
}

int main() {
    vector<int> arr = {1, 4, 45, 6, 0, 19};
    int x = 51;
    cout << smallestSubarrayWithSum(arr, x) << endl;
    return 0;
}`,
          java: `public class Main {
    static int smallestSubarrayWithSum(int[] arr, int x) {
        int n = arr.length, minLen = n + 1;
        int sum = 0, left = 0;

        for (int right = 0; right < n; right++) {
            sum += arr[right];
            while (sum > x) {
                minLen = Math.min(minLen, right - left + 1);
                sum -= arr[left++];
            }
        }
        return minLen == n + 1 ? 0 : minLen;
    }

    public static void main(String[] args) {
        int[] arr = {1, 4, 45, 6, 0, 19};
        int x = 51;
        System.out.println(smallestSubarrayWithSum(arr, x));
    }
}`,
          python: `def smallest_subarray_with_sum(arr, x):
    n = len(arr)
    min_len = n + 1
    window_sum = 0
    left = 0

    for right, val in enumerate(arr):
        window_sum += val
        while window_sum > x:
            min_len = min(min_len, right - left + 1)
            window_sum -= arr[left]
            left += 1
    return 0 if min_len == n + 1 else min_len


if __name__ == "__main__":
    arr = [1, 4, 45, 6, 0, 19]
    x = 51
    print(smallest_subarray_with_sum(arr, x))`,
        },
      },
      {
        id: 'sw-3',
        title: 'Find the longest substring without repeating characters.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Track the last seen index of each character in a hash map. When the right character repeats inside the current window, jump the left boundary just past its previous occurrence.',
        sampleInput: 's = "abcabcbb"',
        sampleOutput: '3',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(min(n, m))',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <unordered_map>
#include <algorithm>
using namespace std;

int lengthOfLongestSubstring(const string& s) {
    unordered_map<char, int> lastSeen;
    int left = 0, best = 0;

    for (int right = 0; right < (int)s.size(); ++right) {
        if (lastSeen.count(s[right]) && lastSeen[s[right]] >= left) {
            left = lastSeen[s[right]] + 1;
        }
        lastSeen[s[right]] = right;
        best = max(best, right - left + 1);
    }
    return best;
}

int main() {
    string s = "abcabcbb";
    cout << lengthOfLongestSubstring(s) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> lastSeen = new HashMap<>();
        int left = 0, best = 0;

        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (lastSeen.containsKey(c) && lastSeen.get(c) >= left) {
                left = lastSeen.get(c) + 1;
            }
            lastSeen.put(c, right);
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        String s = "abcabcbb";
        System.out.println(lengthOfLongestSubstring(s));
    }
}`,
          python: `def length_of_longest_substring(s):
    last_seen = {}
    left = 0
    best = 0

    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best


if __name__ == "__main__":
    s = "abcabcbb"
    print(length_of_longest_substring(s))`,
        },
      },
      {
        id: 'sw-4',
        title: 'Find the longest substring with at most k distinct characters.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Maintain character frequencies inside the sliding window. Expand right each step, and while the number of distinct characters exceeds k, decrement the left character count and remove it when it hits zero.',
        sampleInput: 's = "eceba", k = 2',
        sampleOutput: '3',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <unordered_map>
#include <algorithm>
using namespace std;

int longestWithKDistinct(const string& s, int k) {
    if (k <= 0) return 0;
    unordered_map<char, int> freq;
    int left = 0, best = 0;

    for (int right = 0; right < (int)s.size(); ++right) {
        freq[s[right]]++;
        while ((int)freq.size() > k) {
            if (--freq[s[left]] == 0) freq.erase(s[left]);
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}

int main() {
    string s = "eceba";
    int k = 2;
    cout << longestWithKDistinct(s, k) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int longestWithKDistinct(String s, int k) {
        if (k <= 0) return 0;
        Map<Character, Integer> freq = new HashMap<>();
        int left = 0, best = 0;

        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            freq.put(c, freq.getOrDefault(c, 0) + 1);
            while (freq.size() > k) {
                char lc = s.charAt(left++);
                int cnt = freq.get(lc) - 1;
                if (cnt == 0) freq.remove(lc);
                else freq.put(lc, cnt);
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        String s = "eceba";
        int k = 2;
        System.out.println(longestWithKDistinct(s, k));
    }
}`,
          python: `def longest_with_k_distinct(s, k):
    if k <= 0:
        return 0
    freq = {}
    left = 0
    best = 0

    for right, ch in enumerate(s):
        freq[ch] = freq.get(ch, 0) + 1
        while len(freq) > k:
            lc = s[left]
            freq[lc] -= 1
            if freq[lc] == 0:
                del freq[lc]
            left += 1
        best = max(best, right - left + 1)
    return best


if __name__ == "__main__":
    s = "eceba"
    k = 2
    print(longest_with_k_distinct(s, k))`,
        },
      },
      {
        id: 'sw-5',
        title: 'Find the minimum window substring.',
        difficulty: 'Hard',
        kind: 'code',
        explanation:
          'Count required characters from t and track how many distinct requirements are satisfied by the current window. Expand right until all requirements are met, then contract left to minimize the window length.',
        sampleInput: 's = "ADOBECODEBANC", t = "ABC"',
        sampleOutput: 'BANC',
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(n + m)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <unordered_map>
#include <climits>
using namespace std;

string minWindow(const string& s, const string& t) {
    if (t.empty() || s.size() < t.size()) return "";
    unordered_map<char, int> need, have;
    for (char c : t) need[c]++;

    int required = need.size(), formed = 0;
    int left = 0, bestLen = INT_MAX, bestStart = 0;

    for (int right = 0; right < (int)s.size(); ++right) {
        char c = s[right];
        have[c]++;
        if (need.count(c) && have[c] == need[c]) formed++;

        while (formed == required) {
            if (right - left + 1 < bestLen) {
                bestLen = right - left + 1;
                bestStart = left;
            }
            char lc = s[left++];
            have[lc]--;
            if (need.count(lc) && have[lc] < need[lc]) formed--;
        }
    }
    return bestLen == INT_MAX ? "" : s.substr(bestStart, bestLen);
}

int main() {
    string s = "ADOBECODEBANC";
    string t = "ABC";
    cout << minWindow(s, t) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static String minWindow(String s, String t) {
        if (t.isEmpty() || s.length() < t.length()) return "";
        Map<Character, Integer> need = new HashMap<>(), have = new HashMap<>();
        for (char c : t.toCharArray()) need.put(c, need.getOrDefault(c, 0) + 1);

        int required = need.size(), formed = 0;
        int left = 0, bestLen = Integer.MAX_VALUE, bestStart = 0;

        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            have.put(c, have.getOrDefault(c, 0) + 1);
            if (need.containsKey(c) && have.get(c).intValue() == need.get(c).intValue()) {
                formed++;
            }

            while (formed == required) {
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }
                char lc = s.charAt(left++);
                have.put(lc, have.get(lc) - 1);
                if (need.containsKey(lc) && have.get(lc) < need.get(lc)) formed--;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
    }

    public static void main(String[] args) {
        String s = "ADOBECODEBANC";
        String t = "ABC";
        System.out.println(minWindow(s, t));
    }
}`,
          python: `from collections import Counter


def min_window(s, t):
    if not t or len(s) < len(t):
        return ""
    need = Counter(t)
    have = {}
    required = len(need)
    formed = 0
    left = 0
    best_len = float("inf")
    best_start = 0

    for right, ch in enumerate(s):
        have[ch] = have.get(ch, 0) + 1
        if ch in need and have[ch] == need[ch]:
            formed += 1

        while formed == required:
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_start = left
            lc = s[left]
            have[lc] -= 1
            if lc in need and have[lc] < need[lc]:
                formed -= 1
            left += 1

    return "" if best_len == float("inf") else s[best_start:best_start + best_len]


if __name__ == "__main__":
    s = "ADOBECODEBANC"
    t = "ABC"
    print(min_window(s, t))`,
        },
      },
      {
        id: 'sw-6',
        title: 'Find the maximum of all subarrays of size k (sliding window maximum).',
        difficulty: 'Hard',
        kind: 'code',
        explanation:
          'Use a monotonic decreasing deque of indices. Drop out-of-window indices from the front and smaller-or-equal elements from the back so the front always holds the current window maximum.',
        sampleInput: 'nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3',
        sampleOutput: '[3, 3, 5, 5, 6, 7]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
#include <deque>
using namespace std;

vector<int> maxSlidingWindow(const vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> res;

    for (int i = 0; i < (int)nums.size(); ++i) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) res.push_back(nums[dq.front()]);
    }
    return res;
}

int main() {
    vector<int> nums = {1, 3, -1, -3, 5, 3, 6, 7};
    int k = 3;
    vector<int> res = maxSlidingWindow(nums, k);
    for (int x : res) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        if (n == 0 || k <= 0) return new int[0];
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
        }
        return res;
    }

    public static void main(String[] args) {
        int[] nums = {1, 3, -1, -3, 5, 3, 6, 7};
        int k = 3;
        System.out.println(Arrays.toString(maxSlidingWindow(nums, k)));
    }
}`,
          python: `from collections import deque


def max_sliding_window(nums, k):
    dq = deque()
    res = []

    for i, val in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= val:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(nums[dq[0]])
    return res


if __name__ == "__main__":
    nums = [1, 3, -1, -3, 5, 3, 6, 7]
    k = 3
    print(max_sliding_window(nums, k))`,
        },
      },
      {
        id: 'sw-7',
        title: 'Count occurrences of an anagram in a string.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Slide a fixed window of length len(pat) across txt while maintaining a 26-letter frequency array. Whenever the window frequency array matches the pattern frequency array, increment the count.',
        sampleInput: 'txt = "forxxorfxdofr", pat = "for"',
        sampleOutput: '3',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int countAnagrams(const string& txt, const string& pat) {
    int n = txt.size(), m = pat.size();
    if (m > n) return 0;

    vector<int> patFreq(26, 0), winFreq(26, 0);
    for (int i = 0; i < m; ++i) {
        patFreq[pat[i] - 'a']++;
        winFreq[txt[i] - 'a']++;
    }

    int count = (patFreq == winFreq) ? 1 : 0;
    for (int i = m; i < n; ++i) {
        winFreq[txt[i] - 'a']++;
        winFreq[txt[i - m] - 'a']--;
        if (patFreq == winFreq) count++;
    }
    return count;
}

int main() {
    string txt = "forxxorfxdofr";
    string pat = "for";
    cout << countAnagrams(txt, pat) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int countAnagrams(String txt, String pat) {
        int n = txt.length(), m = pat.length();
        if (m > n) return 0;

        int[] patFreq = new int[26], winFreq = new int[26];
        for (int i = 0; i < m; i++) {
            patFreq[pat.charAt(i) - 'a']++;
            winFreq[txt.charAt(i) - 'a']++;
        }

        int count = Arrays.equals(patFreq, winFreq) ? 1 : 0;
        for (int i = m; i < n; i++) {
            winFreq[txt.charAt(i) - 'a']++;
            winFreq[txt.charAt(i - m) - 'a']--;
            if (Arrays.equals(patFreq, winFreq)) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        String txt = "forxxorfxdofr";
        String pat = "for";
        System.out.println(countAnagrams(txt, pat));
    }
}`,
          python: `def count_anagrams(txt, pat):
    n, m = len(txt), len(pat)
    if m > n:
        return 0

    pat_freq = [0] * 26
    win_freq = [0] * 26
    for i in range(m):
        pat_freq[ord(pat[i]) - ord('a')] += 1
        win_freq[ord(txt[i]) - ord('a')] += 1

    count = 1 if pat_freq == win_freq else 0
    for i in range(m, n):
        win_freq[ord(txt[i]) - ord('a')] += 1
        win_freq[ord(txt[i - m]) - ord('a')] -= 1
        if pat_freq == win_freq:
            count += 1
    return count


if __name__ == "__main__":
    txt = "forxxorfxdofr"
    pat = "for"
    print(count_anagrams(txt, pat))`,
        },
      },
      {
        id: 'sw-8',
        title: 'Find the longest subarray with sum k.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'A pure sliding window only works for non-negative values; using a running prefix sum with a hash map storing the earliest index of each prefix sum handles negative, zero, and positive values alike.',
        sampleInput: 'arr = [10, 5, 2, 7, 1, -10], k = 15',
        sampleOutput: '6',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;

int longestSubarraySumK(const vector<int>& arr, int k) {
    unordered_map<long long, int> firstIndex;
    firstIndex[0] = -1;
    long long sum = 0;
    int best = 0;

    for (int i = 0; i < (int)arr.size(); ++i) {
        sum += arr[i];
        if (firstIndex.count(sum - k)) {
            best = max(best, i - firstIndex[sum - k]);
        }
        if (!firstIndex.count(sum)) firstIndex[sum] = i;
    }
    return best;
}

int main() {
    vector<int> arr = {10, 5, 2, 7, 1, -10};
    int k = 15;
    cout << longestSubarraySumK(arr, k) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int longestSubarraySumK(int[] arr, int k) {
        Map<Long, Integer> firstIndex = new HashMap<>();
        firstIndex.put(0L, -1);
        long sum = 0;
        int best = 0;

        for (int i = 0; i < arr.length; i++) {
            sum += arr[i];
            if (firstIndex.containsKey(sum - k)) {
                best = Math.max(best, i - firstIndex.get(sum - k));
            }
            firstIndex.putIfAbsent(sum, i);
        }
        return best;
    }

    public static void main(String[] args) {
        int[] arr = {10, 5, 2, 7, 1, -10};
        int k = 15;
        System.out.println(longestSubarraySumK(arr, k));
    }
}`,
          python: `def longest_subarray_sum_k(arr, k):
    first_index = {0: -1}
    total = 0
    best = 0

    for i, val in enumerate(arr):
        total += val
        if total - k in first_index:
            best = max(best, i - first_index[total - k])
        if total not in first_index:
            first_index[total] = i
    return best


if __name__ == "__main__":
    arr = [10, 5, 2, 7, 1, -10]
    k = 15
    print(longest_subarray_sum_k(arr, k))`,
        },
      },
      {
        id: 'sw-9',
        title: 'Find the maximum average subarray of size k.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Since k is fixed and positive, maximizing the average is equivalent to maximizing the sum of a size-k window. Slide the window in one pass and divide the maximum sum by k at the end.',
        sampleInput: 'nums = [1, 12, -5, -6, 50, 3], k = 4',
        sampleOutput: '12.75',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

double findMaxAverage(const vector<int>& nums, int k) {
    double windowSum = 0;
    for (int i = 0; i < k; ++i) windowSum += nums[i];

    double maxSum = windowSum;
    for (int i = k; i < (int)nums.size(); ++i) {
        windowSum += nums[i] - nums[i - k];
        maxSum = max(maxSum, windowSum);
    }
    return maxSum / k;
}

int main() {
    vector<int> nums = {1, 12, -5, -6, 50, 3};
    int k = 4;
    cout << findMaxAverage(nums, k) << endl;
    return 0;
}`,
          java: `public class Main {
    static double findMaxAverage(int[] nums, int k) {
        double windowSum = 0;
        for (int i = 0; i < k; i++) windowSum += nums[i];

        double maxSum = windowSum;
        for (int i = k; i < nums.length; i++) {
            windowSum += nums[i] - nums[i - k];
            maxSum = Math.max(maxSum, windowSum);
        }
        return maxSum / k;
    }

    public static void main(String[] args) {
        int[] nums = {1, 12, -5, -6, 50, 3};
        int k = 4;
        System.out.println(findMaxAverage(nums, k));
    }
}`,
          python: `def find_max_average(nums, k):
    window_sum = sum(nums[:k])
    max_sum = window_sum
    for i in range(k, len(nums)):
        window_sum += nums[i] - nums[i - k]
        max_sum = max(max_sum, window_sum)
    return max_sum / k


if __name__ == "__main__":
    nums = [1, 12, -5, -6, 50, 3]
    k = 4
    print(find_max_average(nums, k))`,
        },
      },
      {
        id: 'sw-10',
        title: 'Check if a string contains a permutation of another string.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Slide a window of length len(s1) over s2 and compare 26-letter frequency arrays (or track how many of the 26 characters currently match) to detect any anagram substring in linear time.',
        sampleInput: 's1 = "ab", s2 = "eidbaooo"',
        sampleOutput: 'true',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <array>
using namespace std;

bool checkInclusion(const string& s1, const string& s2) {
    int m = s1.size(), n = s2.size();
    if (m > n) return false;

    array<int, 26> f1{}, f2{};
    for (int i = 0; i < m; ++i) {
        f1[s1[i] - 'a']++;
        f2[s2[i] - 'a']++;
    }
    if (f1 == f2) return true;

    for (int i = m; i < n; ++i) {
        f2[s2[i] - 'a']++;
        f2[s2[i - m] - 'a']--;
        if (f1 == f2) return true;
    }
    return false;
}

int main() {
    string s1 = "ab";
    string s2 = "eidbaooo";
    cout << boolalpha << checkInclusion(s1, s2) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static boolean checkInclusion(String s1, String s2) {
        int m = s1.length(), n = s2.length();
        if (m > n) return false;

        int[] f1 = new int[26], f2 = new int[26];
        for (int i = 0; i < m; i++) {
            f1[s1.charAt(i) - 'a']++;
            f2[s2.charAt(i) - 'a']++;
        }
        if (Arrays.equals(f1, f2)) return true;

        for (int i = m; i < n; i++) {
            f2[s2.charAt(i) - 'a']++;
            f2[s2.charAt(i - m) - 'a']--;
            if (Arrays.equals(f1, f2)) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        String s1 = "ab";
        String s2 = "eidbaooo";
        System.out.println(checkInclusion(s1, s2));
    }
}`,
          python: `def check_inclusion(s1, s2):
    m, n = len(s1), len(s2)
    if m > n:
        return False

    f1 = [0] * 26
    f2 = [0] * 26
    for i in range(m):
        f1[ord(s1[i]) - ord('a')] += 1
        f2[ord(s2[i]) - ord('a')] += 1
    if f1 == f2:
        return True

    for i in range(m, n):
        f2[ord(s2[i]) - ord('a')] += 1
        f2[ord(s2[i - m]) - ord('a')] -= 1
        if f1 == f2:
            return True
    return False


if __name__ == "__main__":
    s1 = "ab"
    s2 = "eidbaooo"
    print(check_inclusion(s1, s2))`,
        },
      },
    ],
  },
  {
    id: 'prefix-sum',
    order: 10,
    title: 'Prefix Sum',
    icon: 'Σ',
    description: 'Cumulative sums, equilibrium/pivot indices, and range sum queries.',
    questions: [
      {
        id: 'ps-1',
        title: 'Compute the prefix sum array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Each entry prefix[i] stores the cumulative sum of arr[0..i], computed as prefix[i - 1] + arr[i] in a single left-to-right pass.',
        sampleInput: 'arr = [1, 2, 3, 4, 5]',
        sampleOutput: '[1, 3, 6, 10, 15]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<long long> buildPrefixSum(const vector<int>& arr) {
    vector<long long> prefix(arr.size());
    if (arr.empty()) return prefix;

    prefix[0] = arr[0];
    for (size_t i = 1; i < arr.size(); ++i) {
        prefix[i] = prefix[i - 1] + arr[i];
    }
    return prefix;
}

int main() {
    vector<int> arr = {1, 2, 3, 4, 5};
    vector<long long> prefix = buildPrefixSum(arr);
    for (long long x : prefix) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static long[] buildPrefixSum(int[] arr) {
        long[] prefix = new long[arr.length];
        if (arr.length == 0) return prefix;

        prefix[0] = arr[0];
        for (int i = 1; i < arr.length; i++) {
            prefix[i] = prefix[i - 1] + arr[i];
        }
        return prefix;
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        System.out.println(Arrays.toString(buildPrefixSum(arr)));
    }
}`,
          python: `def build_prefix_sum(arr):
    prefix = [0] * len(arr)
    for i, val in enumerate(arr):
        prefix[i] = val + (prefix[i - 1] if i > 0 else 0)
    return prefix


if __name__ == "__main__":
    arr = [1, 2, 3, 4, 5]
    print(build_prefix_sum(arr))`,
        },
      },
      {
        id: 'ps-2',
        title: 'Find the subarray with sum equal to k using prefix sums.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'If prefix[i] - prefix[j] = k, then subarray (j + 1..i) sums to k. Store each prefix sum and its index in a hash map (seeded with 0 -> -1) to return the bounds as soon as a match appears.',
        sampleInput: 'arr = [10, 2, -2, -20, 10], k = -10',
        sampleOutput: '[0, 3]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <utility>
using namespace std;

pair<int, int> findSubarrayWithSum(const vector<int>& arr, int k) {
    unordered_map<long long, int> seen;
    seen[0] = -1;
    long long sum = 0;

    for (int i = 0; i < (int)arr.size(); ++i) {
        sum += arr[i];
        if (seen.count(sum - k)) {
            return {seen[sum - k] + 1, i};
        }
        if (!seen.count(sum)) seen[sum] = i;
    }
    return {-1, -1};
}

int main() {
    vector<int> arr = {10, 2, -2, -20, 10};
    int k = -10;
    pair<int, int> res = findSubarrayWithSum(arr, k);
    cout << "[" << res.first << ", " << res.second << "]" << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int[] findSubarrayWithSum(int[] arr, int k) {
        Map<Long, Integer> seen = new HashMap<>();
        seen.put(0L, -1);
        long sum = 0;

        for (int i = 0; i < arr.length; i++) {
            sum += arr[i];
            if (seen.containsKey(sum - k)) {
                return new int[]{seen.get(sum - k) + 1, i};
            }
            seen.putIfAbsent(sum, i);
        }
        return new int[]{-1, -1};
    }

    public static void main(String[] args) {
        int[] arr = {10, 2, -2, -20, 10};
        int k = -10;
        System.out.println(Arrays.toString(findSubarrayWithSum(arr, k)));
    }
}`,
          python: `def find_subarray_with_sum(arr, k):
    seen = {0: -1}
    total = 0

    for i, val in enumerate(arr):
        total += val
        if total - k in seen:
            return (seen[total - k] + 1, i)
        if total not in seen:
            seen[total] = i
    return (-1, -1)


if __name__ == "__main__":
    arr = [10, 2, -2, -20, 10]
    k = -10
    print(find_subarray_with_sum(arr, k))`,
        },
      },
      {
        id: 'ps-3',
        title: 'Find the equilibrium index using prefix sums.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Compute the total sum first, then scan with a running leftSum. An index i is an equilibrium index when leftSum equals totalSum - leftSum - arr[i].',
        sampleInput: 'arr = [-7, 1, 5, 2, -4, 3, 0]',
        sampleOutput: '3',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int equilibriumIndex(const vector<int>& arr) {
    long long total = 0;
    for (int x : arr) total += x;

    long long leftSum = 0;
    for (int i = 0; i < (int)arr.size(); ++i) {
        long long rightSum = total - leftSum - arr[i];
        if (leftSum == rightSum) return i;
        leftSum += arr[i];
    }
    return -1;
}

int main() {
    vector<int> arr = {-7, 1, 5, 2, -4, 3, 0};
    cout << equilibriumIndex(arr) << endl;
    return 0;
}`,
          java: `public class Main {
    static int equilibriumIndex(int[] arr) {
        long total = 0;
        for (int x : arr) total += x;

        long leftSum = 0;
        for (int i = 0; i < arr.length; i++) {
            long rightSum = total - leftSum - arr[i];
            if (leftSum == rightSum) return i;
            leftSum += arr[i];
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {-7, 1, 5, 2, -4, 3, 0};
        System.out.println(equilibriumIndex(arr));
    }
}`,
          python: `def equilibrium_index(arr):
    total = sum(arr)
    left_sum = 0
    for i, val in enumerate(arr):
        if left_sum == total - left_sum - val:
            return i
        left_sum += val
    return -1


if __name__ == "__main__":
    arr = [-7, 1, 5, 2, -4, 3, 0]
    print(equilibrium_index(arr))`,
        },
      },
      {
        id: 'ps-4',
        title: 'Range sum query (immutable array).',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Precompute a 1-indexed prefix sum array of length n + 1 where prefix[i + 1] = prefix[i] + arr[i]. Any inclusive range sum [l, r] is answered in O(1) as prefix[r + 1] - prefix[l].',
        sampleInput: 'nums = [-2, 0, 3, -5, 2, -1]; sumRange(0, 2), sumRange(2, 5), sumRange(0, 5)',
        sampleOutput: '1, -1, -3',
        timeComplexity: 'O(n) build, O(1) query',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

class NumArray {
    vector<long long> prefix;
public:
    NumArray(const vector<int>& nums) : prefix(nums.size() + 1, 0) {
        for (size_t i = 0; i < nums.size(); ++i) {
            prefix[i + 1] = prefix[i] + nums[i];
        }
    }

    long long sumRange(int left, int right) const {
        return prefix[right + 1] - prefix[left];
    }
};

int main() {
    vector<int> nums = {-2, 0, 3, -5, 2, -1};
    NumArray obj(nums);
    cout << obj.sumRange(0, 2) << endl;
    cout << obj.sumRange(2, 5) << endl;
    cout << obj.sumRange(0, 5) << endl;
    return 0;
}`,
          java: `public class Main {
    static class NumArray {
        private final long[] prefix;

        NumArray(int[] nums) {
            prefix = new long[nums.length + 1];
            for (int i = 0; i < nums.length; i++) {
                prefix[i + 1] = prefix[i] + nums[i];
            }
        }

        long sumRange(int left, int right) {
            return prefix[right + 1] - prefix[left];
        }
    }

    public static void main(String[] args) {
        int[] nums = {-2, 0, 3, -5, 2, -1};
        NumArray obj = new NumArray(nums);
        System.out.println(obj.sumRange(0, 2));
        System.out.println(obj.sumRange(2, 5));
        System.out.println(obj.sumRange(0, 5));
    }
}`,
          python: `class NumArray:
    def __init__(self, nums):
        self.prefix = [0] * (len(nums) + 1)
        for i, val in enumerate(nums):
            self.prefix[i + 1] = self.prefix[i] + val

    def sum_range(self, left, right):
        return self.prefix[right + 1] - self.prefix[left]


if __name__ == "__main__":
    nums = [-2, 0, 3, -5, 2, -1]
    obj = NumArray(nums)
    print(obj.sum_range(0, 2))
    print(obj.sum_range(2, 5))
    print(obj.sum_range(0, 5))`,
        },
      },
      {
        id: 'ps-5',
        title: 'Find the maximum subarray sum using prefix sums.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Any subarray sum ending at i equals currentPrefix - earlierPrefix. Track the minimum prefix sum seen so far (starting at 0) and maximize currentPrefix - minPrefix at each step.',
        sampleInput: 'arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
        sampleOutput: '6',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
#include <algorithm>
#include <climits>
using namespace std;

long long maxSubarraySumPrefix(const vector<int>& arr) {
    long long prefix = 0, minPrefix = 0;
    long long best = LLONG_MIN;

    for (int x : arr) {
        prefix += x;
        best = max(best, prefix - minPrefix);
        minPrefix = min(minPrefix, prefix);
    }
    return best;
}

int main() {
    vector<int> arr = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << maxSubarraySumPrefix(arr) << endl;
    return 0;
}`,
          java: `public class Main {
    static long maxSubarraySumPrefix(int[] arr) {
        long prefix = 0, minPrefix = 0;
        long best = Long.MIN_VALUE;

        for (int x : arr) {
            prefix += x;
            best = Math.max(best, prefix - minPrefix);
            minPrefix = Math.min(minPrefix, prefix);
        }
        return best;
    }

    public static void main(String[] args) {
        int[] arr = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
        System.out.println(maxSubarraySumPrefix(arr));
    }
}`,
          python: `def max_subarray_sum_prefix(arr):
    prefix = 0
    min_prefix = 0
    best = float("-inf")

    for x in arr:
        prefix += x
        best = max(best, prefix - min_prefix)
        min_prefix = min(min_prefix, prefix)
    return best


if __name__ == "__main__":
    arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
    print(max_subarray_sum_prefix(arr))`,
        },
      },
      {
        id: 'ps-6',
        title: 'Count subarrays with sum divisible by k.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Two prefix sums with the same remainder modulo k define a subarray divisible by k. Normalize negative remainders into [0, k - 1] and accumulate the frequency of each remainder seen so far.',
        sampleInput: 'nums = [4, 5, 0, -2, -3, 1], k = 5',
        sampleOutput: '7',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(min(n, k))',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int subarraysDivByK(const vector<int>& nums, int k) {
    unordered_map<int, int> freq;
    freq[0] = 1;
    long long sum = 0;
    int count = 0;

    for (int x : nums) {
        sum += x;
        int rem = ((sum % k) + k) % k;
        count += freq[rem];
        freq[rem]++;
    }
    return count;
}

int main() {
    vector<int> nums = {4, 5, 0, -2, -3, 1};
    int k = 5;
    cout << subarraysDivByK(nums, k) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int subarraysDivByK(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1);
        long sum = 0;
        int count = 0;

        for (int x : nums) {
            sum += x;
            int rem = (int) (((sum % k) + k) % k);
            count += freq.getOrDefault(rem, 0);
            freq.put(rem, freq.getOrDefault(rem, 0) + 1);
        }
        return count;
    }

    public static void main(String[] args) {
        int[] nums = {4, 5, 0, -2, -3, 1};
        int k = 5;
        System.out.println(subarraysDivByK(nums, k));
    }
}`,
          python: `def subarrays_div_by_k(nums, k):
    freq = {0: 1}
    total = 0
    count = 0

    for x in nums:
        total += x
        rem = total % k
        count += freq.get(rem, 0)
        freq[rem] = freq.get(rem, 0) + 1
    return count


if __name__ == "__main__":
    nums = [4, 5, 0, -2, -3, 1]
    k = 5
    print(subarrays_div_by_k(nums, k))`,
        },
      },
      {
        id: 'ps-7',
        title: 'Find the longest subarray with equal number of 0s and 1s.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Treat every 0 as -1 and every 1 as +1. Equal counts of 0s and 1s correspond to a zero-sum subarray, found by storing the earliest index of each running balance in a hash map.',
        sampleInput: 'nums = [0, 1, 0, 0, 1, 1, 0]',
        sampleOutput: '6',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;

int findMaxLength(const vector<int>& nums) {
    unordered_map<int, int> firstIndex;
    firstIndex[0] = -1;
    int balance = 0, best = 0;

    for (int i = 0; i < (int)nums.size(); ++i) {
        balance += (nums[i] == 1 ? 1 : -1);
        if (firstIndex.count(balance)) {
            best = max(best, i - firstIndex[balance]);
        } else {
            firstIndex[balance] = i;
        }
    }
    return best;
}

int main() {
    vector<int> nums = {0, 1, 0, 0, 1, 1, 0};
    cout << findMaxLength(nums) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int findMaxLength(int[] nums) {
        Map<Integer, Integer> firstIndex = new HashMap<>();
        firstIndex.put(0, -1);
        int balance = 0, best = 0;

        for (int i = 0; i < nums.length; i++) {
            balance += (nums[i] == 1 ? 1 : -1);
            if (firstIndex.containsKey(balance)) {
                best = Math.max(best, i - firstIndex.get(balance));
            } else {
                firstIndex.put(balance, i);
            }
        }
        return best;
    }

    public static void main(String[] args) {
        int[] nums = {0, 1, 0, 0, 1, 1, 0};
        System.out.println(findMaxLength(nums));
    }
}`,
          python: `def find_max_length(nums):
    first_index = {0: -1}
    balance = 0
    best = 0

    for i, val in enumerate(nums):
        balance += 1 if val == 1 else -1
        if balance in first_index:
            best = max(best, i - first_index[balance])
        else:
            first_index[balance] = i
    return best


if __name__ == "__main__":
    nums = [0, 1, 0, 0, 1, 1, 0]
    print(find_max_length(nums))`,
        },
      },
      {
        id: 'ps-8',
        title: 'Find the product of an array except self.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Store prefix products in the output array during a left-to-right pass, then multiply in suffix products during a right-to-left pass. This avoids division and works even when zeros are present.',
        sampleInput: 'nums = [1, 2, 3, 4]',
        sampleOutput: '[24, 12, 8, 6]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) extra',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> productExceptSelf(const vector<int>& nums) {
    int n = nums.size();
    vector<int> res(n, 1);

    int prefix = 1;
    for (int i = 0; i < n; ++i) {
        res[i] = prefix;
        prefix *= nums[i];
    }

    int suffix = 1;
    for (int i = n - 1; i >= 0; --i) {
        res[i] *= suffix;
        suffix *= nums[i];
    }
    return res;
}

int main() {
    vector<int> nums = {1, 2, 3, 4};
    vector<int> res = productExceptSelf(nums);
    for (int x : res) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];

        int prefix = 1;
        for (int i = 0; i < n; i++) {
            res[i] = prefix;
            prefix *= nums[i];
        }

        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] *= suffix;
            suffix *= nums[i];
        }
        return res;
    }

    public static void main(String[] args) {
        int[] nums = {1, 2, 3, 4};
        System.out.println(Arrays.toString(productExceptSelf(nums)));
    }
}`,
          python: `def product_except_self(nums):
    n = len(nums)
    res = [1] * n

    prefix = 1
    for i in range(n):
        res[i] = prefix
        prefix *= nums[i]

    suffix = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suffix
        suffix *= nums[i]
    return res


if __name__ == "__main__":
    nums = [1, 2, 3, 4]
    print(product_except_self(nums))`,
        },
      },
      {
        id: 'ps-9',
        title: 'Find the pivot index of an array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'The pivot index is the leftmost index whose strictly left sum equals its strictly right sum. Check 2 * leftSum + nums[i] == totalSum while scanning left to right.',
        sampleInput: 'nums = [1, 7, 3, 6, 5, 6]',
        sampleOutput: '3',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int pivotIndex(const vector<int>& nums) {
    long long total = 0;
    for (int x : nums) total += x;

    long long leftSum = 0;
    for (int i = 0; i < (int)nums.size(); ++i) {
        if (leftSum * 2 + nums[i] == total) return i;
        leftSum += nums[i];
    }
    return -1;
}

int main() {
    vector<int> nums = {1, 7, 3, 6, 5, 6};
    cout << pivotIndex(nums) << endl;
    return 0;
}`,
          java: `public class Main {
    static int pivotIndex(int[] nums) {
        long total = 0;
        for (int x : nums) total += x;

        long leftSum = 0;
        for (int i = 0; i < nums.length; i++) {
            if (leftSum * 2 + nums[i] == total) return i;
            leftSum += nums[i];
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] nums = {1, 7, 3, 6, 5, 6};
        System.out.println(pivotIndex(nums));
    }
}`,
          python: `def pivot_index(nums):
    total = sum(nums)
    left_sum = 0
    for i, val in enumerate(nums):
        if left_sum * 2 + val == total:
            return i
        left_sum += val
    return -1


if __name__ == "__main__":
    nums = [1, 7, 3, 6, 5, 6]
    print(pivot_index(nums))`,
        },
      },
      {
        id: 'ps-10',
        title: 'Answer multiple range sum queries efficiently.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Build a 1-indexed prefix sum array once in O(n). Then answer every query [l, r] in O(1) using prefix[r + 1] - prefix[l], reducing total query time from O(n * q) to O(n + q).',
        sampleInput: 'arr = [1, 2, 3, 4, 5], queries = [(0, 2), (1, 3), (2, 4)]',
        sampleOutput: '[6, 9, 12]',
        timeComplexity: 'O(n + q)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

vector<long long> answerRangeQueries(
    const vector<int>& arr,
    const vector<pair<int, int>>& queries
) {
    vector<long long> prefix(arr.size() + 1, 0);
    for (size_t i = 0; i < arr.size(); ++i) {
        prefix[i + 1] = prefix[i] + arr[i];
    }

    vector<long long> ans;
    ans.reserve(queries.size());
    for (const auto& q : queries) {
        ans.push_back(prefix[q.second + 1] - prefix[q.first]);
    }
    return ans;
}

int main() {
    vector<int> arr = {1, 2, 3, 4, 5};
    vector<pair<int, int>> queries = {{0, 2}, {1, 3}, {2, 4}};
    vector<long long> ans = answerRangeQueries(arr, queries);
    for (long long x : ans) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static long[] answerRangeQueries(int[] arr, int[][] queries) {
        long[] prefix = new long[arr.length + 1];
        for (int i = 0; i < arr.length; i++) {
            prefix[i + 1] = prefix[i] + arr[i];
        }

        long[] ans = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int l = queries[i][0], r = queries[i][1];
            ans[i] = prefix[r + 1] - prefix[l];
        }
        return ans;
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        int[][] queries = {{0, 2}, {1, 3}, {2, 4}};
        System.out.println(Arrays.toString(answerRangeQueries(arr, queries)));
    }
}`,
          python: `def answer_range_queries(arr, queries):
    prefix = [0] * (len(arr) + 1)
    for i, val in enumerate(arr):
        prefix[i + 1] = prefix[i] + val

    return [prefix[r + 1] - prefix[l] for l, r in queries]


if __name__ == "__main__":
    arr = [1, 2, 3, 4, 5]
    queries = [(0, 2), (1, 3), (2, 4)]
    print(answer_range_queries(arr, queries))`,
        },
      },
    ],
  },
];
