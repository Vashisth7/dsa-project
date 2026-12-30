export interface WorkedExample {
  difficulty: 'Easy' | 'Medium' | 'Hard';
  title: string;
  badge: string;
  approach: string;
  explanation: string;
  timeComplexity: string;
  spaceComplexity: string;
  cppCode: string;
  javaCode?: string;
  tsCode: string;
  pythonCode: string;
}

export const TOPIC_WORKED_EXAMPLES: Record<string, WorkedExample[]> = {
  arrays: [
    {
      difficulty: 'Easy',
      title: 'Two Sum (Hash Map)',
      badge: 'Complement Lookup',
      approach:
        'Store each number’s index in a hash map. For each number, calculate its complement (target - num) and check if it has already been seen.',
      explanation:
        'Instead of using nested loops which take O(n²) time, we can trade O(n) space for an instant O(1) average lookup. As we traverse the array, we check if the complement already exists in our hash table. If yes, we return the pair of indices immediately. If not, we insert the current number and index into the map. This guarantees each element is processed in a single pass.',
      timeComplexity: 'O(n) single pass',
      spaceComplexity: 'O(n) auxiliary hash table',
      cppCode: `#include <iostream>
#include <unordered_map>
#include <vector>

using namespace std;

// Two Sum - O(n) Time, O(n) Space
vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        int complement = target - nums[i];
        if (seen.count(complement)) {
            return {seen[complement], i};
        }
        seen[nums[i]] = i;
    }
    return {}; // No pair found
}

int main() {
    vector<int> nums = {2, 7, 11, 15};
    int target = 9;
    vector<int> result = twoSum(nums, target);

    if (!result.empty()) {
        cout << "Indices: [" << result[0] << ", " << result[1] << "]\\n";
        cout << "Values: " << nums[result[0]] << " + " << nums[result[1]] << " = " << target << "\\n";
    } else {
        cout << "No pair found\\n";
    }
    return 0;
}`,
      tsCode: `export function twoSum(nums: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement)!, i];
    }
    seen.set(nums[i], i);
  }
  return null;
}

// Test harness
const nums = [2, 7, 11, 15];
const target = 9;
console.log(twoSum(nums, target)); // [0, 1]`,
      pythonCode: `def two_sum(a, target):
    seen = {}
    for i, num in enumerate(a):
        complement = target - num
        if complement in seen:
            print(f"{seen[complement]} {i}")
            return
        seen[num] = i
    print("No pair")

`,
    },
    {
      difficulty: 'Medium',
      title: 'Maximum Subarray (Kadane’s Algorithm)',
      badge: 'Local vs Global Optima',
      approach:
        'At each index, decide whether to extend the current running subarray or start a fresh subarray starting at this element.',
      explanation:
        'Kadane’s algorithm maintains two variables: currentMax (the best subarray sum ending at the current index) and globalMax (the best subarray sum seen anywhere). If adding the current number to the previous running sum makes it smaller than the number itself, we reset and start anew at the current number.',
      timeComplexity: 'O(n) single pass',
      spaceComplexity: 'O(1) constant space',
      cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

using namespace std;

// Maximum Subarray (Kadane's) - O(n) Time, O(1) Space
int maxSubArray(const vector<int>& nums) {
    if (nums.empty()) return 0;
    int currentSum = nums[0];
    int maxSum = nums[0];

    for (size_t i = 1; i < nums.size(); ++i) {
        currentSum = max(nums[i], currentSum + nums[i]);
        maxSum = max(maxSum, currentSum);
    }
    return maxSum;
}

int main() {
    vector<int> nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << "Maximum contiguous sum: " << maxSubArray(nums) << "\\n"; // Output: 6 ([4,-1,2,1])
    return 0;
}`,
      tsCode: `export function maxSubArray(nums: number[]): number {
  if (nums.length === 0) return 0;
  let currentSum = nums[0];
  let maxSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }
  return maxSum;
}`,
      pythonCode: `def max_sub_array(nums: list[int]) -> int:
    current_sum = max_sum = nums[0]
    for num in nums[1:]:
        current_sum = max(num, current_sum + num)
        max_sum = max(max_sum, current_sum)
    return max_sum`,
    },
    {
      difficulty: 'Hard',
      title: 'Trapping Rain Water (Two Pointers)',
      badge: 'Boundary Shrinking',
      approach:
        'Use two pointers from left and right edges, tracking leftMax and rightMax heights.',
      explanation:
        'Water trapped above any bar is determined by min(maxHeightLeft, maxHeightRight) - currentHeight. By processing from the side with the smaller maximum height, we can safely compute trapped water without knowing the exact shape on the other side, because the taller wall guarantees containment.',
      timeComplexity: 'O(n) single pass',
      spaceComplexity: 'O(1) constant space',
      cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

using namespace std;

// Trapping Rain Water - O(n) Time, O(1) Space
int trap(const vector<int>& height) {
    int left = 0, right = static_cast<int>(height.size()) - 1;
    int leftMax = 0, rightMax = 0;
    int trappedWater = 0;

    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                trappedWater += leftMax - height[left];
            }
            ++left;
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                trappedWater += rightMax - height[right];
            }
            --right;
        }
    }
    return trappedWater;
}

int main() {
    vector<int> elevation = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};
    cout << "Total water trapped: " << trap(elevation) << " units\\n"; // Output: 6
    return 0;
}`,
      tsCode: `export function trap(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let total = 0;

  while (left < right) {
    if (height[left] < height[right]) {
      if (height[left] >= leftMax) leftMax = height[left];
      else total += leftMax - height[left];
      left++;
    } else {
      if (height[right] >= rightMax) rightMax = height[right];
      else total += rightMax - height[right];
      right--;
    }
  }
  return total;
}`,
      pythonCode: `def trap(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    left_max, right_max = 0, 0
    total = 0

    while left < right:
        if height[left] < height[right]:
            if height[left] >= left_max:
                left_max = height[left]
            else:
                total += left_max - height[left]
            left += 1
        else:
            if height[right] >= right_max:
                right_max = height[right]
            else:
                total += right_max - height[right]
            right -= 1
    return total`,
    },
  ],

  strings: [
    {
      difficulty: 'Easy',
      title: 'Valid Palindrome',
      badge: 'Two Pointers Inward',
      approach:
        'Advance pointers from start and end, skipping non-alphanumeric characters and comparing lowercase values.',
      explanation:
        'A palindrome reads the same forwards and backwards. We place pointers at 0 and length - 1. Inward while loops advance past punctuation and spaces. If any matching character differs when converted to lowercase, the string is not a palindrome.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(1) in-place pointers',
      cppCode: `#include <cctype>
#include <iostream>
#include <string>

using namespace std;

bool isPalindrome(const string& s) {
    int left = 0, right = static_cast<int>(s.size()) - 1;
    while (left < right) {
        while (left < right && !isalnum(static_cast<unsigned char>(s[left]))) ++left;
        while (left < right && !isalnum(static_cast<unsigned char>(s[right]))) --right;
        if (tolower(static_cast<unsigned char>(s[left])) != tolower(static_cast<unsigned char>(s[right]))) {
            return false;
        }
        ++left;
        --right;
    }
    return true;
}

int main() {
    string input = "A man, a plan, a canal: Panama";
    cout << boolalpha << isPalindrome(input) << "\\n"; // true
    return 0;
}`,
      tsCode: `export function isPalindrome(s: string): boolean {
  let left = 0;
  let right = s.length - 1;
  const isAlphaNum = (c: string) => /[a-z0-9]/i.test(c);

  while (left < right) {
    while (left < right && !isAlphaNum(s[left])) left++;
    while (left < right && !isAlphaNum(s[right])) right--;
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left++;
    right--;
  }
  return true;
}`,
      pythonCode: `def is_palindrome(s: str) -> bool:
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum(): l += 1
        while l < r and not s[r].isalnum(): r -= 1
        if s[l].lower() != s[r].lower(): return False
        l += 1; r -= 1
    return True`,
    },
    {
      difficulty: 'Medium',
      title: 'Longest Substring Without Repeating Characters',
      badge: 'Sliding Window + Last Seen Index',
      approach:
        'Maintain a window [left, right] and update left to jump past the last seen position of any duplicate.',
      explanation:
        'Instead of incrementally shifting the left pointer, keep a hash map or array of the last seen index for each character. When a repeating character is encountered at index right, update left = max(left, lastSeen[char] + 1) to eliminate all duplicate sub-segments in one leap.',
      timeComplexity: 'O(n) single pass',
      spaceComplexity: 'O(min(m, n)) where m is charset size',
      cppCode: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

using namespace std;

int lengthOfLongestSubstring(const string& s) {
    vector<int> lastIndex(256, -1);
    int left = 0, maxLength = 0;

    for (int right = 0; right < static_cast<int>(s.size()); ++right) {
        unsigned char ch = s[right];
        if (lastIndex[ch] >= left) {
            left = lastIndex[ch] + 1;
        }
        lastIndex[ch] = right;
        maxLength = max(maxLength, right - left + 1);
    }
    return maxLength;
}

int main() {
    string text = "abcabcbb";
    cout << "Longest unique substring length: " << lengthOfLongestSubstring(text) << "\\n"; // 3 ("abc")
    return 0;
}`,
      tsCode: `export function lengthOfLongestSubstring(s: string): number {
  const lastIndex = new Map<string, number>();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    if (lastIndex.has(char) && lastIndex.get(char)! >= left) {
      left = lastIndex.get(char)! + 1;
    }
    lastIndex.set(char, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
      pythonCode: `def length_of_longest_substring(s: str) -> int:
    last_pos = {}
    left = max_len = 0
    for right, ch in enumerate(s):
        if ch in last_pos and last_pos[ch] >= left:
            left = last_pos[ch] + 1
        last_pos[ch] = right
        max_len = max(max_len, right - left + 1)
    return max_len`,
    },
    {
      difficulty: 'Hard',
      title: 'Minimum Window Substring',
      badge: 'Frequency Matching Window',
      approach:
        'Expand the right pointer until all characters from target string t are satisfied, then contract left to minimize.',
      explanation:
        'Use two frequency maps (target count and window count). Count matches when a character frequency equals target. When matches == target.unique_chars, record the minimum window length, then greedily contract from the left to discard redundant characters until the condition breaks.',
      timeComplexity: 'O(m + n) time',
      spaceComplexity: 'O(Σ) alphabet storage',
      cppCode: `#include <climits>
#include <iostream>
#include <string>
#include <vector>

using namespace std;

string minWindow(const string& s, const string& t) {
    if (s.empty() || t.empty()) return "";
    vector<int> targetCount(128, 0), windowCount(128, 0);
    for (char c : t) targetCount[static_cast<unsigned char>(c)]++;

    int required = 0;
    for (int count : targetCount) if (count > 0) required++;

    int formed = 0, left = 0, minLen = INT_MAX, startIndex = 0;
    for (int right = 0; right < static_cast<int>(s.size()); ++right) {
        char ch = s[right];
        windowCount[static_cast<unsigned char>(ch)]++;
        if (targetCount[static_cast<unsigned char>(ch)] > 0 &&
            windowCount[static_cast<unsigned char>(ch)] == targetCount[static_cast<unsigned char>(ch)]) {
            formed++;
        }

        while (left <= right && formed == required) {
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                startIndex = left;
            }
            char leftChar = s[left];
            windowCount[static_cast<unsigned char>(leftChar)]--;
            if (targetCount[static_cast<unsigned char>(leftChar)] > 0 &&
                windowCount[static_cast<unsigned char>(leftChar)] < targetCount[static_cast<unsigned char>(leftChar)]) {
                formed--;
            }
            ++left;
        }
    }
    return minLen == INT_MAX ? "" : s.substr(startIndex, minLen);
}

int main() {
    string s = "ADOBECODEBANC", t = "ABC";
    cout << "Minimum window: " << minWindow(s, t) << "\\n"; // "BANC"
    return 0;
}`,
      tsCode: `export function minWindow(s: string, t: string): string {
  const target = new Map<string, number>();
  for (const c of t) target.set(c, (target.get(c) || 0) + 1);

  const window = new Map<string, number>();
  let formed = 0;
  const required = target.size;
  let left = 0, minLen = Infinity, start = 0;

  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    window.set(c, (window.get(c) || 0) + 1);
    if (target.has(c) && window.get(c) === target.get(c)) formed++;

    while (left <= right && formed === required) {
      if (right - left + 1 < minLen) {
        minLen = right - left + 1;
        start = left;
      }
      const lc = s[left];
      window.set(lc, window.get(lc)! - 1);
      if (target.has(lc) && window.get(lc)! < target.get(lc)!) formed--;
      left++;
    }
  }
  return minLen === Infinity ? '' : s.slice(start, start + minLen);
}`,
      pythonCode: `from collections import Counter

def min_window(s: str, t: str) -> str:
    target = Counter(t)
    window = Counter()
    formed, required = 0, len(target)
    left, min_len, start = 0, float('inf'), 0

    for right, char in enumerate(s):
        window[char] += 1
        if char in target and window[char] == target[char]:
            formed += 1
        while left <= right and formed == required:
            if right - left + 1 < min_len:
                min_len = right - left + 1
                start = left
            window[s[left]] -= 1
            if s[left] in target and window[s[left]] < target[s[left]]:
                formed -= 1
            left += 1
    return "" if min_len == float('inf') else s[start:start + min_len]`,
    },
  ],

  hashing: [
    {
      difficulty: 'Easy',
      title: 'Contains Duplicate',
      badge: 'Hash Set Lookup',
      approach:
        'Insert items into a hash set. If an insertion discovers the element already present, return true immediately.',
      explanation:
        'A hash set provides amortized O(1) membership checks. If we process the array element by element, we can immediately terminate on the first duplicate without sorting the entire array.',
      timeComplexity: 'O(n) average time',
      spaceComplexity: 'O(n) auxiliary hash set',
      cppCode: `#include <iostream>
#include <unordered_set>
#include <vector>

using namespace std;

bool containsDuplicate(const vector<int>& nums) {
    unordered_set<int> seen;
    for (int num : nums) {
        if (!seen.insert(num).second) {
            return true;
        }
    }
    return false;
}

int main() {
    vector<int> nums = {1, 2, 3, 1};
    cout << boolalpha << containsDuplicate(nums) << "\\n"; // true
    return 0;
}`,
      tsCode: `export function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>();
  for (const n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}`,
      pythonCode: `def contains_duplicate(nums: list[int]) -> bool:
    return len(nums) != len(set(nums))`,
    },
    {
      difficulty: 'Medium',
      title: 'Group Anagrams',
      badge: 'Canonical Signature Key',
      approach:
        'Map each string to a canonical key (either sorted characters or character frequency count) and append to matching buckets.',
      explanation:
        'Strings that are anagrams of each other share the exact same character histogram and the same sorted string representation. Using the sorted word as the hash map key guarantees all anagrams land in the exact same list.',
      timeComplexity: 'O(n * k log k) time',
      spaceComplexity: 'O(n * k) space',
      cppCode: `#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>

using namespace std;

vector<vector<string>> groupAnagrams(const vector<string>& words) {
    unordered_map<string, vector<string>> groups;
    for (const string& word : words) {
        string key = word;
        sort(key.begin(), key.end());
        groups[key].push_back(word);
    }
    vector<vector<string>> result;
    for (auto& entry : groups) {
        result.push_back(entry.second);
    }
    return result;
}

int main() {
    vector<string> words = {"eat", "tea", "tan", "ate", "nat", "bat"};
    auto groups = groupAnagrams(words);
    for (const auto& group : groups) {
        cout << "[ ";
        for (const auto& w : group) cout << w << " ";
        cout << "]\\n";
    }
    return 0;
}`,
      tsCode: `export function groupAnagrams(strs: string[]): string[][] {
  const map = new Map<string, string[]>();
  for (const s of strs) {
    const key = s.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(s);
  }
  return Array.from(map.values());
}`,
      pythonCode: `from collections import defaultdict

def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    for s in strs:
        groups[tuple(sorted(s))].append(s)
    return list(groups.values())`,
    },
    {
      difficulty: 'Hard',
      title: 'Subarray Sum Equals K',
      badge: 'Prefix Sum Frequency Map',
      approach:
        'Maintain a running prefix sum and count earlier prefixes whose value equals currentSum - k.',
      explanation:
        'If the cumulative sum up to index j is S_j, and the cumulative sum up to index i is S_i, then the subarray sum from i+1 to j is S_j - S_i. Setting S_j - S_i = k means S_i = S_j - k. By keeping a frequency map of prefix sums, we can find all matching earlier prefixes in O(1) time.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(n) hash map space',
      cppCode: `#include <iostream>
#include <unordered_map>
#include <vector>

using namespace std;

int subarraySum(const vector<int>& nums, int k) {
    unordered_map<int, int> prefixFreq;
    prefixFreq[0] = 1; // Base case: an empty subarray has sum 0
    int currentSum = 0;
    int count = 0;

    for (int num : nums) {
        currentSum += num;
        if (prefixFreq.count(currentSum - k)) {
            count += prefixFreq[currentSum - k];
        }
        prefixFreq[currentSum]++;
    }
    return count;
}

int main() {
    vector<int> nums = {1, 2, 3, -2, 2, 1};
    int k = 3;
    cout << "Count of subarrays summing to " << k << ": " << subarraySum(nums, k) << "\\n";
    return 0;
}`,
      tsCode: `export function subarraySum(nums: number[], k: number): number {
  const freq = new Map<number, number>([[0, 1]]);
  let sum = 0, count = 0;

  for (const num of nums) {
    sum += num;
    count += freq.get(sum - k) || 0;
    freq.set(sum, (freq.get(sum) || 0) + 1);
  }
  return count;
}`,
      pythonCode: `def subarray_sum(nums: list[int], k: int) -> int:
    freq = {0: 1}
    current_sum = count = 0
    for num in nums:
        current_sum += num
        count += freq.get(current_sum - k, 0)
        freq[current_sum] = freq.get(current_sum, 0) + 1
    return count`,
    },
  ],

  'two-pointers': [
    {
      difficulty: 'Easy',
      title: 'Remove Duplicates from Sorted Array',
      badge: 'Write Pointer Compaction',
      approach: 'Maintain a slow write index and fast read index to overwrite duplicates in-place.',
      explanation:
        'Since the array is sorted, duplicates are strictly adjacent. We keep a write pointer at 1. Whenever the read pointer finds an element different from the previous element, write it to nums[write] and advance write.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(1) in-place',
      cppCode: `#include <iostream>
#include <vector>

using namespace std;

int removeDuplicates(vector<int>& nums) {
    if (nums.empty()) return 0;
    int write = 1;
    for (size_t read = 1; read < nums.size(); ++read) {
        if (nums[read] != nums[read - 1]) {
            nums[write++] = nums[read];
        }
    }
    return write;
}

int main() {
    vector<int> nums = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};
    int k = removeDuplicates(nums);
    cout << "Unique count: " << k << "\\nElements: ";
    for (int i = 0; i < k; ++i) cout << nums[i] << " ";
    cout << "\\n";
    return 0;
}`,
      tsCode: `export function removeDuplicates(nums: number[]): number {
  if (nums.length === 0) return 0;
  let write = 1;
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[read - 1]) {
      nums[write++] = nums[read];
    }
  }
  return write;
}`,
      pythonCode: `def remove_duplicates(nums: list[int]) -> int:
    if not nums: return 0
    write = 1
    for read in range(1, len(nums)):
        if nums[read] != nums[read - 1]:
            nums[write] = nums[read]
            write += 1
    return write`,
    },
    {
      difficulty: 'Medium',
      title: '3Sum',
      badge: 'Sort + Inward Pointers',
      approach:
        'Sort the array, fix one element nums[i], and use two inward-moving pointers to find pairs summing to -nums[i].',
      explanation:
        'Sorting puts equal elements together so duplicates can be skipped easily. For each index i, we search the subarray to its right with left = i + 1 and right = n - 1. If sum < 0, advance left; if sum > 0, decrement right. When sum == 0, record the triplet and skip duplicate adjacent values.',
      timeComplexity: 'O(n²) time',
      spaceComplexity: 'O(1) extra space (excluding output)',
      cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

using namespace std;

vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> result;
    int n = static_cast<int>(nums.size());

    for (int i = 0; i < n - 2; ++i) {
        if (i > 0 && nums[i] == nums[i - 1]) continue; // Skip duplicate first number
        int left = i + 1, right = n - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                result.push_back({nums[i], nums[left], nums[right]});
                while (left < right && nums[left] == nums[left + 1]) ++left;
                while (left < right && nums[right] == nums[right - 1]) --right;
                ++left; --right;
            } else if (sum < 0) {
                ++left;
            } else {
                --right;
            }
        }
    }
    return result;
}

int main() {
    vector<int> nums = {-1, 0, 1, 2, -1, -4};
    auto triplets = threeSum(nums);
    for (const auto& t : triplets) {
        cout << "[" << t[0] << ", " << t[1] << ", " << t[2] << "] ";
    }
    cout << "\\n";
    return 0;
}`,
      tsCode: `export function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b);
  const result: number[][] = [];

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum === 0) {
        result.push([nums[i], nums[l], nums[r]]);
        while (l < r && nums[l] === nums[l + 1]) l++;
        while (l < r && nums[r] === nums[r - 1]) r--;
        l++; r--;
      } else if (sum < 0) {
        l++;
      } else {
        r--;
      }
    }
  }
  return result;
}`,
      pythonCode: `def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]: continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s == 0:
                res.append([nums[i], nums[l], nums[r]])
                while l < r and nums[l] == nums[l + 1]: l += 1
                while l < r and nums[r] == nums[r - 1]: r -= 1
                l += 1; r -= 1
            elif s < 0: l += 1
            else: r -= 1
    return res`,
    },
    {
      difficulty: 'Hard',
      title: 'Container With Most Water',
      badge: 'Greedy Width Reduction',
      approach:
        'Position pointers at both ends. Compute the water area and advance the pointer at the shorter boundary.',
      explanation:
        'Area is width * min(height[left], height[right]). Moving the taller wall cannot increase the area because width decreases and the height remains bottlenecked by the shorter wall. Therefore, moving the shorter wall inward is the only choice that can potentially uncover a taller wall and increase area.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(1) space',
      cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

using namespace std;

int maxArea(const vector<int>& height) {
    int left = 0, right = static_cast<int>(height.size()) - 1;
    int maxWater = 0;

    while (left < right) {
        int width = right - left;
        int currentWater = width * min(height[left], height[right]);
        maxWater = max(maxWater, currentWater);

        if (height[left] < height[right]) {
            ++left;
        } else {
            --right;
        }
    }
    return maxWater;
}

int main() {
    vector<int> heights = {1, 8, 6, 2, 5, 4, 8, 3, 7};
    cout << "Max water area: " << maxArea(heights) << "\\n"; // 49
    return 0;
}`,
      tsCode: `export function maxArea(height: number[]): number {
  let left = 0, right = height.length - 1;
  let maxWater = 0;

  while (left < right) {
    const area = (right - left) * Math.min(height[left], height[right]);
    maxWater = Math.max(maxWater, area);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return maxWater;
}`,
      pythonCode: `def max_area(height: list[int]) -> int:
    l, r = 0, len(height) - 1
    max_water = 0
    while l < r:
        max_water = max(max_water, (r - l) * min(height[l], height[r]))
        if height[l] < height[r]: l += 1
        else: r -= 1
    return max_water`,
    },
  ],

  'sliding-window': [
    {
      difficulty: 'Easy',
      title: 'Maximum Average Subarray I',
      badge: 'Fixed-Size Rolling Sum',
      approach:
        'Calculate the sum of the first k elements, then slide the window by adding the entering item and subtracting the departing item.',
      explanation:
        'Instead of recalculating the sum of k elements at every index (which takes O(k) per step), maintain a rolling sum in O(1) time per step. Track the maximum sum and divide by k at the end.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(1) space',
      cppCode: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

using namespace std;

double findMaxAverage(const vector<int>& nums, int k) {
    int currentSum = accumulate(nums.begin(), nums.begin() + k, 0);
    int maxSum = currentSum;

    for (size_t i = k; i < nums.size(); ++i) {
        currentSum += nums[i] - nums[i - k];
        maxSum = max(maxSum, currentSum);
    }
    return static_cast<double>(maxSum) / k;
}

int main() {
    vector<int> nums = {1, 12, -5, -6, 50, 3};
    int k = 4;
    cout << "Max average: " << findMaxAverage(nums, k) << "\\n"; // 12.75
    return 0;
}`,
      tsCode: `export function findMaxAverage(nums: number[], k: number): number {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let maxSum = sum;

  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k];
    maxSum = Math.max(maxSum, sum);
  }
  return maxSum / k;
}`,
      pythonCode: `def find_max_average(nums: list[int], k: int) -> float:
    current_sum = sum(nums[:k])
    max_sum = current_sum
    for i in range(k, len(nums)):
        current_sum += nums[i] - nums[i - k]
        max_sum = max(max_sum, current_sum)
    return max_sum / k`,
    },
    {
      difficulty: 'Medium',
      title: 'Longest Repeating Character Replacement',
      badge: 'Dynamic Window with Dominant Count',
      approach:
        'Track character counts in the window and shrink when (windowLength - maxFrequency) > k.',
      explanation:
        'A window is valid if we can replace all non-dominant characters with at most k edits. The formula is windowLength - maxCount <= k. When this is violated, increment left to contract the window.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(1) 26-letter frequency array',
      cppCode: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

using namespace std;

int characterReplacement(const string& s, int k) {
    vector<int> freq(26, 0);
    int left = 0, maxCount = 0, maxLength = 0;

    for (int right = 0; right < static_cast<int>(s.size()); ++right) {
        maxCount = max(maxCount, ++freq[s[right] - 'A']);
        while ((right - left + 1) - maxCount > k) {
            freq[s[left] - 'A']--;
            left++;
        }
        maxLength = max(maxLength, right - left + 1);
    }
    return maxLength;
}

int main() {
    string s = "AABABBA";
    int k = 1;
    cout << "Max length after " << k << " edits: " << characterReplacement(s, k) << "\\n"; // 4
    return 0;
}`,
      tsCode: `export function characterReplacement(s: string, k: number): number {
  const freq = new Array(26).fill(0);
  let left = 0, maxCount = 0, maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    const idx = s.charCodeAt(right) - 65;
    maxCount = Math.max(maxCount, ++freq[idx]);
    while (right - left + 1 - maxCount > k) {
      freq[s.charCodeAt(left) - 65]--;
      left++;
    }
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
      pythonCode: `from collections import defaultdict

def character_replacement(s: str, k: int) -> int:
    freq = defaultdict(int)
    left = max_count = max_len = 0
    for right, ch in enumerate(s):
        freq[ch] += 1
        max_count = max(max_count, freq[ch])
        while (right - left + 1) - max_count > k:
            freq[s[left]] -= 1
            left += 1
        max_len = max(max_len, right - left + 1)
    return max_len`,
    },
    {
      difficulty: 'Hard',
      title: 'Sliding Window Maximum',
      badge: 'Monotonic Decreasing Deque',
      approach:
        'Maintain indices in a double-ended queue where values are strictly decreasing. The front is always the window maximum.',
      explanation:
        'When a new number arrives, remove smaller elements from the back of the deque because they will never be the maximum again. Then discard indices from the front that have fallen outside the current window.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(k) deque space',
      cppCode: `#include <deque>
#include <iostream>
#include <vector>

using namespace std;

vector<int> maxSlidingWindow(const vector<int>& nums, int k) {
    deque<int> dq; // stores indices
    vector<int> result;

    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        // Evict expired elements
        if (!dq.empty() && dq.front() <= i - k) {
            dq.pop_front();
        }
        // Evict elements smaller than current
        while (!dq.empty() && nums[dq.back()] <= nums[i]) {
            dq.pop_back();
        }
        dq.push_back(i);
        // Start recording maximums once window reaches size k
        if (i >= k - 1) {
            result.push_back(nums[dq.front()]);
        }
    }
    return result;
}

int main() {
    vector<int> nums = {1, 3, -1, -3, 5, 3, 6, 7};
    int k = 3;
    auto ans = maxSlidingWindow(nums, k);
    for (int x : ans) cout << x << " ";
    cout << "\\n"; // 3 3 5 5 6 7
    return 0;
}`,
      tsCode: `export function maxSlidingWindow(nums: number[], k: number): number[] {
  const dq: number[] = [];
  const result: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    if (dq.length && dq[0] <= i - k) dq.shift();
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) result.push(nums[dq[0]]);
  }
  return result;
}`,
      pythonCode: `from collections import deque

def max_sliding_window(nums: list[int], k: int) -> list[int]:
    dq = deque()
    result = []
    for i, num in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= num:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result`,
    },
  ],

  'linked-lists': [
    {
      difficulty: 'Easy',
      title: 'Reverse Linked List',
      badge: '3-Pointer Iterative Rewiring',
      approach: 'Iterate with prev, curr, and next pointers, pointing each node’s next to prev.',
      explanation:
        'Save curr->next before modifying it. Redirect curr->next to prev, then advance prev to curr and curr to next. When curr becomes null, prev is the new head.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(1) in-place',
      cppCode: `#include <iostream>

using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}

int main() {
    ListNode* head = new ListNode(1);
    head->next = new ListNode(2);
    head->next->next = new ListNode(3);

    head = reverseList(head);
    for (ListNode* p = head; p != nullptr; p = p->next) cout << p->val << " ";
    cout << "\\n"; // 3 2 1
    return 0;
}`,
      tsCode: `class ListNode {
  constructor(public val = 0, public next: ListNode | null = null) {}
}

export function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,
      pythonCode: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_list(head: ListNode | None) -> ListNode | None:
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev, curr = curr, nxt
    return prev`,
    },
    {
      difficulty: 'Medium',
      title: 'Remove Nth Node From End of List',
      badge: 'Two-Pointer Lead Distance',
      approach:
        'Send a fast pointer n nodes ahead, then advance slow and fast together until fast reaches the end.',
      explanation:
        'Use a dummy node pointing to head to seamlessly handle edge cases where the head itself is deleted. Advance fast n+1 steps. Then move both fast and slow until fast reaches null. Slow will now point directly before the target node.',
      timeComplexity: 'O(n) single pass',
      spaceComplexity: 'O(1) space',
      cppCode: `#include <iostream>

using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0);
    dummy.next = head;
    ListNode* fast = &dummy;
    ListNode* slow = &dummy;

    for (int i = 0; i <= n; ++i) {
        if (!fast) return head;
        fast = fast->next;
    }
    while (fast != nullptr) {
        fast = fast->next;
        slow = slow->next;
    }
    ListNode* toDelete = slow->next;
    slow->next = slow->next->next;
    delete toDelete;
    return dummy.next;
}

int main() {
    ListNode* head = new ListNode(1);
    head->next = new ListNode(2);
    head->next->next = new ListNode(3);
    head->next->next->next = new ListNode(4);

    head = removeNthFromEnd(head, 2);
    for (ListNode* p = head; p; p = p->next) cout << p->val << " ";
    cout << "\\n"; // 1 2 4
    return 0;
}`,
      tsCode: `export function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let fast: ListNode | null = dummy;
  let slow: ListNode | null = dummy;

  for (let i = 0; i <= n; i++) fast = fast?.next ?? null;
  while (fast) {
    fast = fast.next;
    slow = slow!.next;
  }
  slow!.next = slow!.next?.next ?? null;
  return dummy.next;
}`,
      pythonCode: `def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n + 1):
        fast = fast.next
    while fast:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next
    return dummy.next`,
    },
    {
      difficulty: 'Hard',
      title: 'Reverse Nodes in k-Group',
      badge: 'Grouped Pointer Reversal',
      approach:
        'Check if k nodes remain; if so, reverse that chunk and reconnect boundaries recursively or iteratively.',
      explanation:
        'First count to verify that at least k nodes are present. If fewer than k nodes remain, leave them untouched. Otherwise, reverse the k nodes and connect the previous tail to the newly reversed head, repeating for subsequent chunks.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(1) extra space',
      cppCode: `#include <iostream>

using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

ListNode* reverseKGroup(ListNode* head, int k) {
    ListNode* curr = head;
    int count = 0;
    while (curr && count < k) {
        curr = curr->next;
        count++;
    }
    if (count == k) {
        ListNode* prev = nullptr;
        curr = head;
        for (int i = 0; i < k; ++i) {
            ListNode* nextNode = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nextNode;
        }
        head->next = reverseKGroup(curr, k);
        return prev;
    }
    return head;
}

int main() {
    ListNode* head = new ListNode(1);
    head->next = new ListNode(2);
    head->next->next = new ListNode(3);
    head->next->next->next = new ListNode(4);
    head->next->next->next->next = new ListNode(5);

    head = reverseKGroup(head, 2);
    for (ListNode* p = head; p; p = p->next) cout << p->val << " ";
    cout << "\\n"; // 2 1 4 3 5
    return 0;
}`,
      tsCode: `export function reverseKGroup(head: ListNode | null, k: number): ListNode | null {
  let curr = head, count = 0;
  while (curr && count < k) { curr = curr.next; count++; }
  if (count === k) {
    let prev: ListNode | null = null;
    curr = head;
    for (let i = 0; i < k; i++) {
      const next = curr!.next;
      curr!.next = prev;
      prev = curr;
      curr = next;
    }
    head!.next = reverseKGroup(curr, k);
    return prev;
  }
  return head;
}`,
      pythonCode: `def reverse_k_group(head: ListNode | None, k: int) -> ListNode | None:
    curr, count = head, 0
    while curr and count < k:
        curr = curr.next
        count += 1
    if count == k:
        prev, curr = None, head
        for _ in range(k):
            nxt = curr.next
            curr.next = prev
            prev, curr = curr, nxt
        head.next = reverse_k_group(curr, k)
        return prev
    return head`,
    },
  ],

  'stacks-queues': [
    {
      difficulty: 'Easy',
      title: 'Valid Parentheses',
      badge: 'LIFO Bracket Matching',
      approach:
        'Push opening brackets to stack; pop and verify match when closing brackets are encountered.',
      explanation:
        'A stack ensures the most recently opened bracket is closed first. If a closing bracket does not match the stack top or the stack is empty upon receiving a closer, the string is invalid. The stack must be empty when complete.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(n) stack space',
      cppCode: `#include <iostream>
#include <stack>
#include <string>

using namespace std;

bool isValid(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') {
            st.push(c);
        } else {
            if (st.empty()) return false;
            char top = st.top();
            st.pop();
            if ((c == ')' && top != '(') ||
                (c == '}' && top != '{') ||
                (c == ']' && top != '[')) {
                return false;
            }
        }
    }
    return st.empty();
}

int main() {
    cout << boolalpha << isValid("{[()]}") << "\\n"; // true
    cout << boolalpha << isValid("{[(])}") << "\\n"; // false
    return 0;
}`,
      tsCode: `export function isValid(s: string): boolean {
  const stack: string[] = [];
  const map: Record<string, string> = { ')': '(', '}': '{', ']': '[' };

  for (const c of s) {
    if (c === '(' || c === '{' || c === '[') stack.push(c);
    else if (stack.pop() !== map[c]) return false;
  }
  return stack.length === 0;
}`,
      pythonCode: `def is_valid(s: str) -> bool:
    stack = []
    pairs = {')': '(', '}': '{', ']': '['}
    for char in s:
        if char in '({[':
            stack.append(char)
        elif not stack or stack.pop() != pairs[char]:
            return False
    return not stack`,
    },
    {
      difficulty: 'Medium',
      title: 'Daily Temperatures',
      badge: 'Monotonic Decreasing Stack',
      approach:
        'Keep unresolved day indices in a decreasing stack. Pop and record day difference when a warmer temperature arrives.',
      explanation:
        'Store day indices whose warmer day is not yet found. When temperature on day i is higher than temperature at stack.top(), pop stack.top() and set result[top] = i - top. Repeat until stack top is higher or empty, then push i.',
      timeComplexity: 'O(n) amortized (each element pushed and popped once)',
      spaceComplexity: 'O(n) stack storage',
      cppCode: `#include <iostream>
#include <stack>
#include <vector>

using namespace std;

vector<int> dailyTemperatures(const vector<int>& temperatures) {
    int n = static_cast<int>(temperatures.size());
    vector<int> result(n, 0);
    stack<int> st; // stores indices

    for (int i = 0; i < n; ++i) {
        while (!st.empty() && temperatures[i] > temperatures[st.top()]) {
            int prevDay = st.top();
            st.pop();
            result[prevDay] = i - prevDay;
        }
        st.push(i);
    }
    return result;
}

int main() {
    vector<int> temps = {73, 74, 75, 71, 69, 72, 76, 73};
    auto days = dailyTemperatures(temps);
    for (int d : days) cout << d << " ";
    cout << "\\n"; // 1 1 4 2 1 1 0 0
    return 0;
}`,
      tsCode: `export function dailyTemperatures(temperatures: number[]): number[] {
  const result = new Array(temperatures.length).fill(0);
  const stack: number[] = [];

  for (let i = 0; i < temperatures.length; i++) {
    while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const prev = stack.pop()!;
      result[prev] = i - prev;
    }
    stack.push(i);
  }
  return result;
}`,
      pythonCode: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    result = [0] * len(temperatures)
    stack = [] # indices
    for i, t in enumerate(temperatures):
        while stack and t > temperatures[stack[-1]]:
            prev = stack.pop()
            result[prev] = i - prev
        stack.append(i)
    return result`,
    },
    {
      difficulty: 'Hard',
      title: 'Largest Rectangle in Histogram',
      badge: 'Monotonic Increasing Boundary Stack',
      approach:
        'For each bar, find the first smaller bar to the left and right to determine the maximum width rectangle it can anchor.',
      explanation:
        'Push bar indices to an increasing stack. When a bar lower than stack top is met, pop the top. The popped bar is the height, the current index is the right boundary, and the new stack top is the left boundary.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(n) stack space',
      cppCode: `#include <algorithm>
#include <iostream>
#include <stack>
#include <vector>

using namespace std;

int largestRectangleArea(const vector<int>& heights) {
    stack<int> st;
    int maxArea = 0;
    int n = static_cast<int>(heights.size());

    for (int i = 0; i <= n; ++i) {
        int currentHeight = (i == n) ? 0 : heights[i];
        while (!st.empty() && currentHeight < heights[st.top()]) {
            int h = heights[st.top()];
            st.pop();
            int width = st.empty() ? i : i - st.top() - 1;
            maxArea = max(maxArea, h * width);
        }
        st.push(i);
    }
    return maxArea;
}

int main() {
    vector<int> heights = {2, 1, 5, 6, 2, 3};
    cout << "Largest rectangle area: " << largestRectangleArea(heights) << "\\n"; // 10
    return 0;
}`,
      tsCode: `export function largestRectangleArea(heights: number[]): number {
  const stack: number[] = [];
  let maxArea = 0;
  for (let i = 0; i <= heights.length; i++) {
    const h = i === heights.length ? 0 : heights[i];
    while (stack.length && h < heights[stack[stack.length - 1]]) {
      const height = heights[stack.pop()!];
      const width = stack.length ? i - stack[stack.length - 1] - 1 : i;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return maxArea;
}`,
      pythonCode: `def largest_rectangle_area(heights: list[int]) -> int:
    stack = []
    max_area = 0
    for i in range(len(heights) + 1):
        h = 0 if i == len(heights) else heights[i]
        while stack and h < heights[stack[-1]]:
            height = heights[stack.pop()]
            width = i if not stack else i - stack[-1] - 1
            max_area = max(max_area, height * width)
        stack.append(i)
    return max_area`,
    },
  ],

  'binary-search': [
    {
      difficulty: 'Easy',
      title: 'Binary Search (Standard)',
      badge: 'Halving Search Space',
      approach: 'Compare target with midpoint. Discard the impossible half on each step.',
      explanation:
        'With left = 0 and right = n - 1, compute mid = left + (right - left) / 2 to avoid overflow. If nums[mid] == target, return mid. If nums[mid] < target, search right half (left = mid + 1); otherwise search left half (right = mid - 1).',
      timeComplexity: 'O(log n) time',
      spaceComplexity: 'O(1) space',
      cppCode: `#include <iostream>
#include <vector>

using namespace std;

int search(const vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> nums = {-1, 0, 3, 5, 9, 12};
    cout << "Target 9 index: " << search(nums, 9) << "\\n"; // 4
    return 0;
}`,
      tsCode: `export function search(nums: number[], target: number): number {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = (left + right) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
      pythonCode: `def search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target: return mid
        if nums[mid] < target: left = mid + 1
        else: right = mid - 1
    return -1`,
    },
    {
      difficulty: 'Medium',
      title: 'Search in Rotated Sorted Array',
      badge: 'Sorted Half Detection',
      approach:
        'At each midpoint, identify which half is normally sorted, then check if target falls inside that sorted range.',
      explanation:
        'Even in a rotated sorted array, splitting at any midpoint divides the array into at least one normally sorted half. If nums[left] <= nums[mid], the left half is sorted. If target is within nums[left] and nums[mid], search left; otherwise search right.',
      timeComplexity: 'O(log n) time',
      spaceComplexity: 'O(1) space',
      cppCode: `#include <iostream>
#include <vector>

using namespace std;

int searchRotated(const vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;

        // Left half is sorted
        if (nums[left] <= nums[mid]) {
            if (target >= nums[left] && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else { // Right half is sorted
            if (target > nums[mid] && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    return -1;
}

int main() {
    vector<int> nums = {4, 5, 6, 7, 0, 1, 2};
    cout << "Index of 0: " << searchRotated(nums, 0) << "\\n"; // 4
    return 0;
}`,
      tsCode: `export function searchRotated(nums: number[], target: number): number {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = (left + right) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[left] <= nums[mid]) {
      if (target >= nums[left] && target < nums[mid]) right = mid - 1;
      else left = mid + 1;
    } else {
      if (target > nums[mid] && target <= nums[right]) left = mid + 1;
      else right = mid - 1;
    }
  }
  return -1;
}`,
      pythonCode: `def search_rotated(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1
    while l <= r:
        m = (l + r) // 2
        if nums[m] == target: return m
        if nums[l] <= nums[m]:
            if nums[l] <= target < nums[m]: r = m - 1
            else: l = m + 1
        else:
            if nums[m] < target <= nums[r]: l = m + 1
            else: r = m - 1
    return -1`,
    },
    {
      difficulty: 'Hard',
      title: 'Koko Eating Bananas (Binary Search on Answer)',
      badge: 'Monotonic Predicate Range',
      approach:
        'Binary search the minimum eating speed k in [1, max(piles)] using a feasibility function.',
      explanation:
        'If Koko can finish all bananas in h hours with speed k, she can also finish with any speed > k. This monotonicity allows binary searching the answer. For each midpoint speed, calculate total hours needed: sum(ceil(pile / speed)). If hours <= h, speed is feasible, try smaller speed.',
      timeComplexity: 'O(n * log(max_pile)) time',
      spaceComplexity: 'O(1) space',
      cppCode: `#include <algorithm>
#include <cmath>
#include <iostream>
#include <vector>

using namespace std;

bool canFinish(const vector<int>& piles, int speed, int h) {
    long long hours = 0;
    for (int p : piles) {
        hours += (p + speed - 1) / speed; // Equivalent to ceil(p / speed)
    }
    return hours <= h;
}

int minEatingSpeed(const vector<int>& piles, int h) {
    int left = 1;
    int right = *max_element(piles.begin(), piles.end());
    int result = right;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (canFinish(piles, mid, h)) {
            result = mid;
            right = mid - 1; // Try slower speed
        } else {
            left = mid + 1; // Must eat faster
        }
    }
    return result;
}

int main() {
    vector<int> piles = {3, 6, 7, 11};
    int h = 8;
    cout << "Minimum speed: " << minEatingSpeed(piles, h) << " bananas/hr\\n"; // 4
    return 0;
}`,
      tsCode: `export function minEatingSpeed(piles: number[], h: number): number {
  let left = 1;
  let right = Math.max(...piles);
  let ans = right;

  while (left <= right) {
    const mid = (left + right) >> 1;
    let hours = 0;
    for (const p of piles) hours += Math.ceil(p / mid);
    if (hours <= h) {
      ans = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
  return ans;
}`,
      pythonCode: `import math

def min_eating_speed(piles: list[int], h: int) -> int:
    left, right = 1, max(piles)
    ans = right
    while left <= right:
        mid = (left + right) // 2
        hours = sum(math.ceil(p / mid) for p in piles)
        if hours <= h:
            ans = mid
            right = mid - 1
        else:
            left = mid + 1
    return ans`,
    },
  ],

  trees: [
    {
      difficulty: 'Easy',
      title: 'Maximum Depth of Binary Tree',
      badge: 'Bottom-Up Recursion',
      approach:
        'Base case: empty node has depth 0. Recursive step: 1 + max(leftDepth, rightDepth).',
      explanation:
        'A binary tree is defined recursively. The height of any subtree is determined by the taller of its child subtrees plus one for the current node.',
      timeComplexity: 'O(n) time visits all nodes',
      spaceComplexity: 'O(h) recursion stack height',
      cppCode: `#include <algorithm>
#include <iostream>

using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

int maxDepth(TreeNode* root) {
    if (root == nullptr) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}

int main() {
    TreeNode* root = new TreeNode(3);
    root->left = new TreeNode(9);
    root->right = new TreeNode(20);
    root->right->left = new TreeNode(15);
    root->right->right = new TreeNode(7);

    cout << "Max depth: " << maxDepth(root) << "\\n"; // 3
    return 0;
}`,
      tsCode: `class TreeNode {
  constructor(public val = 0, public left: TreeNode | null = null, public right: TreeNode | null = null) {}
}

export function maxDepth(root: TreeNode | null): number {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
      pythonCode: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val; self.left = left; self.right = right

def max_depth(root: TreeNode | None) -> int:
    if not root: return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
    },
    {
      difficulty: 'Medium',
      title: 'Validate Binary Search Tree',
      badge: 'Exclusive Range Bounds',
      approach: 'Recursively pass valid range boundaries [low, high] down to every child node.',
      explanation:
        'It is not sufficient for a node to be larger than its immediate left child and smaller than its immediate right child; every node in the entire left subtree must be strictly less than the ancestor. Passing (low, high) bounds down recursively enforces this invariant.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(h) recursion stack',
      cppCode: `#include <climits>
#include <iostream>

using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

bool validate(TreeNode* node, long long minVal, long long maxVal) {
    if (!node) return true;
    if (node->val <= minVal || node->val >= maxVal) return false;
    return validate(node->left, minVal, node->val) &&
           validate(node->right, node->val, maxVal);
}

bool isValidBST(TreeNode* root) {
    return validate(root, LLONG_MIN, LLONG_MAX);
}

int main() {
    TreeNode* root = new TreeNode(2);
    root->left = new TreeNode(1);
    root->right = new TreeNode(3);
    cout << boolalpha << "Is Valid BST: " << isValidBST(root) << "\\n"; // true
    return 0;
}`,
      tsCode: `export function isValidBST(root: TreeNode | null, min = -Infinity, max = Infinity): boolean {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}`,
      pythonCode: `def is_valid_bst(root: TreeNode | None, min_val=float('-inf'), max_val=float('inf')) -> bool:
    if not root: return True
    if not (min_val < root.val < max_val): return False
    return is_valid_bst(root.left, min_val, root.val) and is_valid_bst(root.right, root.val, max_val)`,
    },
    {
      difficulty: 'Hard',
      title: 'Lowest Common Ancestor of Binary Tree',
      badge: 'Subtree Discovery Propagator',
      approach:
        'Search left and right subtrees. The lowest node receiving non-null results from both sides is the LCA.',
      explanation:
        'If the current node matches p or q, return current node. Recursively search left and right subtrees. If both return non-null, current node is the lowest node where paths diverge (the LCA). If only one returns non-null, propagate that non-null node upward.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(h) stack space',
      cppCode: `#include <iostream>

using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;

    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);

    if (left && right) return root; // Split point
    return left ? left : right;
}

int main() {
    TreeNode* root = new TreeNode(3);
    root->left = new TreeNode(5);
    root->right = new TreeNode(1);
    root->left->left = new TreeNode(6);
    root->left->right = new TreeNode(2);

    TreeNode* lca = lowestCommonAncestor(root, root->left, root->left->right);
    cout << "LCA value: " << lca->val << "\\n"; // 5
    return 0;
}`,
      tsCode: `export function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left ?? right;
}`,
      pythonCode: `def lowest_common_ancestor(root: TreeNode | None, p: TreeNode, q: TreeNode) -> TreeNode | None:
    if not root or root == p or root == q:
        return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    if left and right: return root
    return left or right`,
    },
  ],

  graphs: [
    {
      difficulty: 'Easy',
      title: 'Flood Fill',
      badge: 'Recursive 4-Way Grid DFS',
      approach:
        'If starting pixel does not already match newColor, recursively recolor adjacent matching pixels.',
      explanation:
        'Standard grid flood fill checks 4 directions (up, down, left, right). To prevent infinite cycles, check if the start cell color already equals the replacement color.',
      timeComplexity: 'O(rows * cols) time',
      spaceComplexity: 'O(rows * cols) recursion stack',
      cppCode: `#include <iostream>
#include <vector>

using namespace std;

void dfs(vector<vector<int>>& image, int r, int c, int oldColor, int newColor) {
    if (r < 0 || r >= static_cast<int>(image.size()) ||
        c < 0 || c >= static_cast<int>(image[0].size()) ||
        image[r][c] != oldColor) {
        return;
    }
    image[r][c] = newColor;
    dfs(image, r + 1, c, oldColor, newColor);
    dfs(image, r - 1, c, oldColor, newColor);
    dfs(image, r, c + 1, oldColor, newColor);
    dfs(image, r, c - 1, oldColor, newColor);
}

vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int color) {
    int oldColor = image[sr][sc];
    if (oldColor != color) {
        dfs(image, sr, sc, oldColor, color);
    }
    return image;
}

int main() {
    vector<vector<int>> grid = {{1, 1, 1}, {1, 1, 0}, {1, 0, 1}};
    floodFill(grid, 1, 1, 2);
    for (const auto& row : grid) {
        for (int val : row) cout << val << " ";
        cout << "\\n";
    }
    return 0;
}`,
      tsCode: `export function floodFill(image: number[][], sr: number, sc: number, color: number): number[][] {
  const oldColor = image[sr][sc];
  if (oldColor === color) return image;

  function dfs(r: number, c: number) {
    if (r < 0 || r >= image.length || c < 0 || c >= image[0].length || image[r][c] !== oldColor) return;
    image[r][c] = color;
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  }
  dfs(sr, sc);
  return image;
}`,
      pythonCode: `def flood_fill(image: list[list[int]], sr: int, sc: int, color: int) -> list[list[int]]:
    old = image[sr][sc]
    if old == color: return image
    def dfs(r, c):
        if 0 <= r < len(image) and 0 <= c < len(image[0]) and image[r][c] == old:
            image[r][c] = color
            dfs(r+1, c); dfs(r-1, c); dfs(r, c+1); dfs(r, c-1)
    dfs(sr, sc)
    return image`,
    },
    {
      difficulty: 'Medium',
      title: 'Number of Islands',
      badge: 'Connected Components Traversal',
      approach:
        'Iterate across all cells. When unvisited land "1" is encountered, increment island count and run DFS/BFS to sink that entire connected island.',
      explanation:
        'Each connected component of 1s represents one island. When a 1 is encountered, increment island count, then trigger DFS to change all connected 1s to 0s (sinking the island) so they are not counted again.',
      timeComplexity: 'O(M * N) time',
      spaceComplexity: 'O(M * N) worst case recursion',
      cppCode: `#include <iostream>
#include <vector>

using namespace std;

void sinkIsland(vector<vector<char>>& grid, int r, int c) {
    if (r < 0 || r >= static_cast<int>(grid.size()) ||
        c < 0 || c >= static_cast<int>(grid[0].size()) ||
        grid[r][c] != '1') return;

    grid[r][c] = '0'; // Mark visited
    sinkIsland(grid, r + 1, c);
    sinkIsland(grid, r - 1, c);
    sinkIsland(grid, r, c + 1);
    sinkIsland(grid, r, c - 1);
}

int numIslands(vector<vector<char>>& grid) {
    int count = 0;
    for (int r = 0; r < static_cast<int>(grid.size()); ++r) {
        for (int c = 0; c < static_cast<int>(grid[0].size()); ++c) {
            if (grid[r][c] == '1') {
                count++;
                sinkIsland(grid, r, c);
            }
        }
    }
    return count;
}

int main() {
    vector<vector<char>> grid = {
        {'1', '1', '0', '0'},
        {'1', '1', '0', '0'},
        {'0', '0', '1', '0'},
        {'0', '0', '0', '1'}
    };
    cout << "Islands: " << numIslands(grid) << "\\n"; // 3
    return 0;
}`,
      tsCode: `export function numIslands(grid: string[][]): number {
  let count = 0;
  function dfs(r: number, c: number) {
    if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] !== '1') return;
    grid[r][c] = '0';
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  }
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c] === '1') { count++; dfs(r, c); }
    }
  }
  return count;
}`,
      pythonCode: `def num_islands(grid: list[list[str]]) -> int:
    count = 0
    def dfs(r, c):
        if 0 <= r < len(grid) and 0 <= c < len(grid[0]) and grid[r][c] == '1':
            grid[r][c] = '0'
            dfs(r+1, c); dfs(r-1, c); dfs(r, c+1); dfs(r, c-1)
    for r in range(len(grid)):
        for c in range(len(grid[0])):
            if grid[r][c] == '1':
                count += 1
                dfs(r, c)
    return count`,
    },
    {
      difficulty: 'Hard',
      title: 'Network Delay Time (Dijkstra’s Algorithm)',
      badge: 'Min-Heap Priority Queue Relaxation',
      approach:
        'Run Dijkstra’s algorithm from source node k using a min-heap to find the shortest distance to all vertices.',
      explanation:
        'Model the network as a directed weighted graph. Use a min-priority queue storing (distance, node). Pop the minimum distance node, relax all outgoing edges, and record shortest distances. If any node remains unreachable, return -1; otherwise return the maximum of all shortest distances.',
      timeComplexity: 'O((V + E) log V) time',
      spaceComplexity: 'O(V + E) graph and heap space',
      cppCode: `#include <algorithm>
#include <climits>
#include <iostream>
#include <queue>
#include <vector>

using namespace std;

int networkDelayTime(const vector<vector<int>>& times, int n, int k) {
    // Adjacency list: u -> list of (v, weight)
    vector<vector<pair<int, int>>> graph(n + 1);
    for (const auto& edge : times) {
        graph[edge[0]].push_back({edge[1], edge[2]});
    }

    // Min-heap storing {distance, node}
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    vector<int> dist(n + 1, INT_MAX);

    dist[k] = 0;
    pq.push({0, k});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;

        for (const auto& [v, weight] : graph[u]) {
            if (dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                pq.push({dist[v], v});
            }
        }
    }

    int maxTime = 0;
    for (int i = 1; i <= n; ++i) {
        if (dist[i] == INT_MAX) return -1;
        maxTime = max(maxTime, dist[i]);
    }
    return maxTime;
}

int main() {
    vector<vector<int>> times = {{2, 1, 1}, {2, 3, 1}, {3, 4, 1}};
    cout << "Time for all nodes to receive signal: " << networkDelayTime(times, 4, 2) << "\\n"; // 2
    return 0;
}`,
      tsCode: `export function networkDelayTime(times: number[][], n: number, k: number): number {
  const dist = new Array(n + 1).fill(Infinity);
  dist[k] = 0;

  // Bellman-Ford / Relaxation pass for clean TS
  for (let i = 0; i < n - 1; i++) {
    for (const [u, v, w] of times) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
      }
    }
  }
  let maxTime = 0;
  for (let i = 1; i <= n; i++) {
    if (dist[i] === Infinity) return -1;
    maxTime = Math.max(maxTime, dist[i]);
  }
  return maxTime;
}`,
      pythonCode: `import heapq
from collections import defaultdict

def network_delay_time(times: list[list[int]], n: int, k: int) -> int:
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))
    pq = [(0, k)]
    dist = {}
    while pq:
        d, node = heapq.heappop(pq)
        if node in dist: continue
        dist[node] = d
        for neighbor, weight in graph[node]:
            if neighbor not in dist:
                heapq.heappush(pq, (d + weight, neighbor))
    return max(dist.values()) if len(dist) == n else -1`,
    },
  ],

  backtracking: [
    {
      difficulty: 'Easy',
      title: 'Subsets (Power Set)',
      badge: 'Binary Decision Tree',
      approach:
        'At each element index, branch into either including or excluding the current value.',
      explanation:
        'For an array of length n, there are 2ⁿ subsets. The recursion tree branches twice at each step: recurse without nums[index], then push nums[index], recurse, and pop back (unchoose).',
      timeComplexity: 'O(n * 2ⁿ) time',
      spaceComplexity: 'O(n) recursion depth',
      cppCode: `#include <iostream>
#include <vector>

using namespace std;

void backtrack(const vector<int>& nums, int start, vector<int>& current, vector<vector<int>>& result) {
    result.push_back(current);
    for (size_t i = start; i < nums.size(); ++i) {
        current.push_back(nums[i]);
        backtrack(nums, i + 1, current, result);
        current.pop_back(); // Unchoose
    }
}

vector<vector<int>> subsets(const vector<int>& nums) {
    vector<vector<int>> result;
    vector<int> current;
    backtrack(nums, 0, current, result);
    return result;
}

int main() {
    vector<int> nums = {1, 2, 3};
    auto sets = subsets(nums);
    for (const auto& s : sets) {
        cout << "[ ";
        for (int x : s) cout << x << " ";
        cout << "]\\n";
    }
    return 0;
}`,
      tsCode: `export function subsets(nums: number[]): number[][] {
  const result: number[][] = [];
  function backtrack(start: number, path: number[]) {
    result.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1, path);
      path.pop();
    }
  }
  backtrack(0, []);
  return result;
}`,
      pythonCode: `def subsets(nums: list[int]) -> list[list[int]]:
    res = []
    def backtrack(start, path):
        res.append(list(path))
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1, path)
            path.pop()
    backtrack(0, [])
    return res`,
    },
    {
      difficulty: 'Medium',
      title: 'Combination Sum',
      badge: 'Unbounded Choice Tree',
      approach:
        'Explore candidate numbers, allowing repeated usage of the same element while remainder >= 0.',
      explanation:
        'Sort candidates for early pruning. At each branch, test picking candidate[i]. Subtract candidate[i] from remaining target. Because the same element can be chosen repeatedly, recurse with the same index i. If remainder becomes 0, save the path.',
      timeComplexity: 'O(2^(target / min)) output sensitive',
      spaceComplexity: 'O(target / min) stack depth',
      cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

using namespace std;

void backtrack(const vector<int>& candidates, int target, int start,
               vector<int>& path, vector<vector<int>>& result) {
    if (target == 0) {
        result.push_back(path);
        return;
    }
    for (size_t i = start; i < candidates.size(); ++i) {
        if (candidates[i] > target) break; // Prune branch
        path.push_back(candidates[i]);
        backtrack(candidates, target - candidates[i], i, path, result); // reuse i
        path.pop_back(); // Backtrack
    }
}

vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
    sort(candidates.begin(), candidates.end());
    vector<vector<int>> result;
    vector<int> path;
    backtrack(candidates, target, 0, path, result);
    return result;
}

int main() {
    vector<int> candidates = {2, 3, 6, 7};
    auto combos = combinationSum(candidates, 7);
    for (const auto& c : combos) {
        cout << "[ ";
        for (int x : c) cout << x << " ";
        cout << "]\\n"; // [2, 2, 3] and [7]
    }
    return 0;
}`,
      tsCode: `export function combinationSum(candidates: number[], target: number): number[][] {
  candidates.sort((a, b) => a - b);
  const result: number[][] = [];
  function backtrack(rem: number, start: number, path: number[]) {
    if (rem === 0) { result.push([...path]); return; }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > rem) break;
      path.push(candidates[i]);
      backtrack(rem - candidates[i], i, path);
      path.pop();
    }
  }
  backtrack(target, 0, []);
  return result;
}`,
      pythonCode: `def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    res = []
    def backtrack(rem, start, path):
        if rem == 0:
            res.append(list(path))
            return
        for i in range(start, len(candidates)):
            if candidates[i] > rem: break
            path.append(candidates[i])
            backtrack(rem - candidates[i], i, path)
            path.pop()
    backtrack(target, 0, [])
    return res`,
    },
    {
      difficulty: 'Hard',
      title: 'N-Queens',
      badge: 'Diagonal and Column Safety Bitmasking',
      approach:
        'Place queens row by row. Use sets or bitmasks to verify column, major diagonal, and minor diagonal safety in O(1).',
      explanation:
        'A chessboard has n rows and n columns. Exactly one queen must reside in each row. We track occupied columns, positive diagonals (row + col), and negative diagonals (row - col). At row r, try placing a queen in column c. If safe, mark sets, recurse to row r + 1, and backtrack.',
      timeComplexity: 'O(n!) time',
      spaceComplexity: 'O(n) auxiliary memory',
      cppCode: `#include <iostream>
#include <string>
#include <unordered_set>
#include <vector>

using namespace std;

void solve(int row, int n, vector<string>& board,
           unordered_set<int>& cols,
           unordered_set<int>& diag1,
           unordered_set<int>& diag2,
           vector<vector<string>>& result) {
    if (row == n) {
        result.push_back(board);
        return;
    }
    for (int col = 0; col < n; ++col) {
        if (cols.count(col) || diag1.count(row - col) || diag2.count(row + col)) {
            continue;
        }
        board[row][col] = 'Q';
        cols.insert(col);
        diag1.insert(row - col);
        diag2.insert(row + col);

        solve(row + 1, n, board, cols, diag1, diag2, result);

        board[row][col] = '.';
        cols.erase(col);
        diag1.erase(row - col);
        diag2.erase(row + col);
    }
}

vector<vector<string>> solveNQueens(int n) {
    vector<vector<string>> result;
    vector<string> board(n, string(n, '.'));
    unordered_set<int> cols, diag1, diag2;
    solve(0, n, board, cols, diag1, diag2, result);
    return result;
}

int main() {
    auto boards = solveNQueens(4);
    cout << "Solutions for 4-Queens: " << boards.size() << "\\n"; // 2
    return 0;
}`,
      tsCode: `export function solveNQueens(n: number): string[][] {
  const result: string[][] = [];
  const cols = new Set<number>();
  const diag1 = new Set<number>();
  const diag2 = new Set<number>();
  const board = Array.from({ length: n }, () => '.'.repeat(n));

  function solve(row: number, current: string[]) {
    if (row === n) { result.push([...current]); return; }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;
      cols.add(col); diag1.add(row - col); diag2.add(row + col);
      current.push('.'.repeat(col) + 'Q' + '.'.repeat(n - col - 1));
      solve(row + 1, current);
      current.pop();
      cols.delete(col); diag1.delete(row - col); diag2.delete(row + col);
    }
  }
  solve(0, []);
  return result;
}`,
      pythonCode: `def solve_n_queens(n: int) -> list[list[str]]:
    res = []
    cols, diag1, diag2 = set(), set(), set()
    board = [['.'] * n for _ in range(n)]

    def solve(r):
        if r == n:
            res.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2: continue
            cols.add(c); diag1.add(r - c); diag2.add(r + c)
            board[r][c] = 'Q'
            solve(r + 1)
            board[r][c] = '.'
            cols.remove(c); diag1.remove(r - c); diag2.remove(r + c)
    solve(0)
    return res`,
    },
  ],

  'dynamic-programming': [
    {
      difficulty: 'Easy',
      title: 'Climbing Stairs',
      badge: 'Fibonacci State Transitions',
      approach: 'Ways to step n equal ways(n - 1) + ways(n - 2). Use two rolling variables.',
      explanation:
        'To reach step n, the very last step had to be either 1 step from (n - 1) or 2 steps from (n - 2). By caching only the previous two step values, we compute the result in O(n) time and O(1) space.',
      timeComplexity: 'O(n) time',
      spaceComplexity: 'O(1) constant memory',
      cppCode: `#include <iostream>

using namespace std;

int climbStairs(int n) {
    if (n <= 2) return n;
    int prev2 = 1; // 1 step
    int prev1 = 2; // 2 steps

    for (int i = 3; i <= n; ++i) {
        int current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }
    return prev1;
}

int main() {
    cout << "Ways to climb 5 stairs: " << climbStairs(5) << "\\n"; // 8
    return 0;
}`,
      tsCode: `export function climbStairs(n: number): number {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) {
    const next = a + b;
    a = b;
    b = next;
  }
  return b;
}`,
      pythonCode: `def climb_stairs(n: int) -> int:
    if n <= 2: return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
    },
    {
      difficulty: 'Medium',
      title: 'Coin Change',
      badge: 'Bottom-Up Tabulation',
      approach:
        'Let dp[i] be the minimum coins needed to make amount i. For each amount, test using each coin.',
      explanation:
        'Initialize dp array of size amount + 1 with amount + 1 (representing infinity), with dp[0] = 0. For each coin, update dp[i] = min(dp[i], dp[i - coin] + 1). If dp[amount] remains unchanged, the amount cannot be formed.',
      timeComplexity: 'O(amount * coins.length) time',
      spaceComplexity: 'O(amount) space',
      cppCode: `#include <algorithm>
#include <iostream>
#include <vector>

using namespace std;

int coinChange(const vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;

    for (int coin : coins) {
        for (int i = coin; i <= amount; ++i) {
            dp[i] = min(dp[i], dp[i - coin] + 1);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}

int main() {
    vector<int> coins = {1, 2, 5};
    int amount = 11;
    cout << "Fewest coins for " << amount << ": " << coinChange(coins, amount) << "\\n"; // 3 (5 + 5 + 1)
    return 0;
}`,
      tsCode: `export function coinChange(coins: number[], amount: number): number {
  const dp = new Array(amount + 1).fill(amount + 1);
  dp[0] = 0;

  for (const c of coins) {
    for (let i = c; i <= amount; i++) {
      dp[i] = Math.min(dp[i], dp[i - c] + 1);
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
}`,
      pythonCode: `def coin_change(coins: list[int], amount: int) -> int:
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for coin in coins:
        for i in range(coin, amount + 1):
            dp[i] = min(dp[i], dp[i - coin] + 1)
    return -1 if dp[amount] > amount else dp[amount]`,
    },
    {
      difficulty: 'Hard',
      title: 'Longest Common Subsequence',
      badge: '2D Grid Subproblem Decomposition',
      approach:
        'If text1[i] == text2[j], dp[i][j] = 1 + dp[i-1][j-1]; otherwise max(dp[i-1][j], dp[i][j-1]).',
      explanation:
        'Let dp[i][j] represent the LCS length of prefixes text1[0..i-1] and text2[0..j-1]. If the current characters match, we extend the diagonal LCS by 1. If they do not match, we take the maximum between dropping text1[i-1] or dropping text2[j-1]. Memory can be reduced to O(min(m, n)) with two rolling rows.',
      timeComplexity: 'O(m * n) time',
      spaceComplexity: 'O(m * n) or O(n) rolling row',
      cppCode: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

using namespace std;

int longestCommonSubsequence(const string& text1, const string& text2) {
    int m = static_cast<int>(text1.size());
    int n = static_cast<int>(text2.size());
    vector<int> prev(n + 1, 0), curr(n + 1, 0);

    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (text1[i - 1] == text2[j - 1]) {
                curr[j] = 1 + prev[j - 1];
            } else {
                curr[j] = max(prev[j], curr[j - 1]);
            }
        }
        prev = curr;
    }
    return prev[n];
}

int main() {
    string s1 = "abcde", s2 = "ace";
    cout << "LCS length: " << longestCommonSubsequence(s1, s2) << "\\n"; // 3 ("ace")
    return 0;
}`,
      tsCode: `export function longestCommonSubsequence(text1: string, text2: string): number {
  const m = text1.length, n = text2.length;
  let prev = new Array(n + 1).fill(0);

  for (let i = 1; i <= m; i++) {
    const curr = new Array(n + 1).fill(0);
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) curr[j] = 1 + prev[j - 1];
      else curr[j] = Math.max(prev[j], curr[j - 1]);
    }
    prev = curr;
  }
  return prev[n];
}`,
      pythonCode: `def longest_common_subsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)
    prev = [0] * (n + 1)
    for i in range(1, m + 1):
        curr = [0] * (n + 1)
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                curr[j] = 1 + prev[j - 1]
            else:
                curr[j] = max(prev[j], curr[j - 1])
        prev = curr
    return prev[n]`,
    },
  ],
};
