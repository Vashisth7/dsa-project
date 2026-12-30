import { PracticeTopicGroup } from './types';

export const TOPICS_07_08: PracticeTopicGroup[] = [
  {
    id: 'hashing',
    order: 7,
    title: 'Hashing',
    icon: '#',
    description: 'Hash maps, sets, collision handling, frequency, and subarray sums.',
    questions: [
      {
        id: 'hash-1',
        title: 'What is a hash table? How does it work?',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'A hash table stores key-value pairs in an underlying array of buckets. A hash function maps each key to an integer bucket index so lookup, insertion, and deletion run in O(1) average time, while collisions are handled via chaining or open addressing.',
        sampleInput: 'put("apple", 3), add("banana", 1), containsKey("apple")',
        sampleOutput: 'apple: 3, banana: 1, hasApple: true',
        timeComplexity: 'O(1) average / O(n) worst',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

void demoHashTable() {
    unordered_map<string, int> freq;
    freq["apple"] = 3;
    freq["banana"] += 1;
    bool hasApple = freq.count("apple") > 0;

    cout << "apple: " << freq["apple"] << endl;
    cout << "banana: " << freq["banana"] << endl;
    cout << "hasApple: " << (hasApple ? "true" : "false") << endl;
}

int main() {
    demoHashTable();
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static void demoHashTable() {
        Map<String, Integer> freq = new HashMap<>();
        freq.put("apple", 3);
        freq.put("banana", freq.getOrDefault("banana", 0) + 1);
        boolean hasApple = freq.containsKey("apple");

        System.out.println("apple: " + freq.get("apple"));
        System.out.println("banana: " + freq.get("banana"));
        System.out.println("hasApple: " + hasApple);
    }

    public static void main(String[] args) {
        demoHashTable();
    }
}`,
          python: `def demo_hash_table() -> dict[str, int]:
    freq: dict[str, int] = {}
    freq["apple"] = 3
    freq["banana"] = freq.get("banana", 0) + 1
    has_apple = "apple" in freq
    print("has_apple:", has_apple)
    return freq


if __name__ == "__main__":
    result = demo_hash_table()
    print("freq:", result)`
        }
      },
      {
        id: 'hash-2',
        title: 'What is a hash function? Give examples.',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'A hash function deterministically converts an arbitrary key into a fixed-size integer index that distributes keys uniformly across buckets. Common examples include the division method (k mod m), multiplication method, polynomial rolling hash for strings, and cryptographic hashes like SHA-256.',
        sampleInput: 'capacity = 101; intHash(257, 101), intHash(-5, 101), stringHash("hello", 101)',
        sampleOutput: 'intHash(257, 101): 55, intHash(-5, 101): 96, stringHash("hello", 101): 17',
        timeComplexity: 'O(1) for integers / O(L) for length-L strings',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

// Division hash for integers
int intHash(int key, int capacity) {
    return ((key % capacity) + capacity) % capacity;
}

// Polynomial rolling hash for strings
long long stringHash(const string& s, int capacity) {
    long long h = 0, p = 31;
    for (unsigned char c : s) {
        h = (h * p + c) % capacity;
    }
    return h;
}

int main() {
    int capacity = 101;
    cout << "intHash(257, 101): " << intHash(257, capacity) << endl;
    cout << "intHash(-5, 101): " << intHash(-5, capacity) << endl;
    cout << "stringHash(\\"hello\\", 101): " << stringHash("hello", capacity) << endl;
    return 0;
}`,
          java: `public class Main {
    public static int intHash(int key, int capacity) {
        return Math.floorMod(key, capacity);
    }

    public static long stringHash(String s, int capacity) {
        long h = 0, p = 31;
        for (int i = 0; i < s.length(); i++) {
            h = (h * p + s.charAt(i)) % capacity;
        }
        return h;
    }

    public static void main(String[] args) {
        int capacity = 101;
        System.out.println("intHash(257, 101): " + intHash(257, capacity));
        System.out.println("intHash(-5, 101): " + intHash(-5, capacity));
        System.out.println("stringHash(\\"hello\\", 101): " + stringHash("hello", capacity));
    }
}`,
          python: `def int_hash(key: int, capacity: int) -> int:
    return key % capacity


def string_hash(s: str, capacity: int) -> int:
    h, p = 0, 31
    for ch in s:
        h = (h * p + ord(ch)) % capacity
    return h


if __name__ == "__main__":
    capacity = 101
    print("int_hash(257, 101):", int_hash(257, capacity))
    print("int_hash(-5, 101):", int_hash(-5, capacity))
    print("string_hash('hello', 101):", string_hash("hello", capacity))`
        }
      },
      {
        id: 'hash-3',
        title: 'Explain collision resolution techniques (chaining, open addressing).',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'A collision occurs when two distinct keys hash to the same bucket. Separate chaining stores a linked list (or dynamic array) at each bucket, while open addressing probes alternate array slots using linear probing, quadratic probing, or double hashing until an empty slot is found.',
        sampleInput: 'capacity = 5; Chaining: put(1, 100), put(6, 200); Linear probing: insert 1, 6, 11',
        sampleOutput: 'Chaining: get(1)=100, get(6)=200; Linear probing slots: [null, 1, 6, 11, null]',
        timeComplexity: 'O(1) average (low load factor) / O(n) worst',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <list>
#include <utility>
#include <vector>
using namespace std;

// Separate chaining bucket layout
struct ChainingTable {
    vector<list<pair<int, int>>> buckets;
    explicit ChainingTable(int cap) : buckets(cap) {}

    int idx(int k) const {
        int cap = (int)buckets.size();
        return ((k % cap) + cap) % cap;
    }

    void put(int k, int v) {
        auto& chain = buckets[idx(k)];
        for (auto& p : chain) {
            if (p.first == k) {
                p.second = v;
                return;
            }
        }
        chain.emplace_back(k, v);
    }

    int get(int k) const {
        for (const auto& p : buckets[idx(k)]) {
            if (p.first == k) return p.second;
        }
        return -1;
    }
};

// Open addressing with linear probing
struct LinearProbingTable {
    vector<int> keys;
    vector<bool> used;
    explicit LinearProbingTable(int cap) : keys(cap), used(cap, false) {}

    void insert(int k) {
        int cap = (int)keys.size();
        int i = ((k % cap) + cap) % cap;
        int start = i;
        while (used[i] && keys[i] != k) {
            i = (i + 1) % cap;
            if (i == start) return;
        }
        keys[i] = k;
        used[i] = true;
    }

    void print() const {
        for (int i = 0; i < (int)keys.size(); i++) {
            if (used[i]) cout << "[" << i << ":" << keys[i] << "] ";
            else cout << "[" << i << ":-] ";
        }
        cout << endl;
    }
};

int main() {
    ChainingTable ct(5);
    ct.put(1, 100);
    ct.put(6, 200); // collides with 1 mod 5
    cout << "Chaining get(1): " << ct.get(1) << ", get(6): " << ct.get(6) << endl;

    LinearProbingTable lt(5);
    lt.insert(1);
    lt.insert(6); // probes to next open slot
    lt.insert(11);
    cout << "Linear probing slots: ";
    lt.print();
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    // Separate chaining
    static class ChainingTable {
        private final List<List<int[]>> buckets = new ArrayList<>();

        ChainingTable(int cap) {
            for (int i = 0; i < cap; i++) buckets.add(new LinkedList<>());
        }

        private int idx(int key) {
            return Math.floorMod(key, buckets.size());
        }

        void put(int key, int val) {
            List<int[]> chain = buckets.get(idx(key));
            for (int[] pair : chain) {
                if (pair[0] == key) {
                    pair[1] = val;
                    return;
                }
            }
            chain.add(new int[]{key, val});
        }

        int get(int key) {
            for (int[] pair : buckets.get(idx(key))) {
                if (pair[0] == key) return pair[1];
            }
            return -1;
        }
    }

    // Open addressing (linear probing) helper
    static int probeSlot(Integer[] table, int key) {
        int i = Math.floorMod(key, table.length);
        int start = i;
        while (table[i] != null && table[i] != key) {
            i = (i + 1) % table.length;
            if (i == start) return -1;
        }
        return i;
    }

    public static void main(String[] args) {
        ChainingTable ct = new ChainingTable(5);
        ct.put(1, 100);
        ct.put(6, 200);
        System.out.println("Chaining get(1): " + ct.get(1) + ", get(6): " + ct.get(6));

        Integer[] table = new Integer[5];
        for (int key : new int[]{1, 6, 11}) {
            int slot = probeSlot(table, key);
            if (slot != -1) table[slot] = key;
        }
        System.out.println("Linear probing slots: " + Arrays.toString(table));
    }
}`,
          python: `from __future__ import annotations


class ChainingTable:
    def __init__(self, cap: int = 8) -> None:
        self.buckets: list[list[tuple[int, int]]] = [[] for _ in range(cap)]

    def put(self, key: int, val: int) -> None:
        chain = self.buckets[key % len(self.buckets)]
        for i, (k, _) in enumerate(chain):
            if k == key:
                chain[i] = (key, val)
                return
        chain.append((key, val))

    def get(self, key: int) -> int:
        for k, v in self.buckets[key % len(self.buckets)]:
            if k == key:
                return v
        return -1


def linear_probe_insert(table: list[int | None], key: int) -> None:
    i = key % len(table)
    start = i
    while table[i] is not None and table[i] != key:
        i = (i + 1) % len(table)
        if i == start:
            return
    table[i] = key


if __name__ == "__main__":
    ct = ChainingTable(5)
    ct.put(1, 100)
    ct.put(6, 200)
    print("Chaining get(1):", ct.get(1), "get(6):", ct.get(6))

    table: list[int | None] = [None] * 5
    for k in (1, 6, 11):
        linear_probe_insert(table, k)
    print("Linear probing slots:", table)`
        }
      },
      {
        id: 'hash-4',
        title: 'Find the first repeating element in an array using hashing.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Traverse the array from right to left while tracking seen values in a hash set. Each time an element is already in the set, update the answer index; the final stored value is the repeating element with the smallest first index.',
        sampleInput: 'arr = [10, 5, 3, 4, 3, 5, 6]',
        sampleOutput: 'First repeating: 5',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <unordered_set>
#include <vector>
using namespace std;

int firstRepeating(const vector<int>& arr) {
    unordered_set<int> seen;
    int ansIdx = -1;
    for (int i = (int)arr.size() - 1; i >= 0; i--) {
        if (seen.count(arr[i])) ansIdx = i;
        else seen.insert(arr[i]);
    }
    return ansIdx == -1 ? -1 : arr[ansIdx];
}

int main() {
    vector<int> arr = {10, 5, 3, 4, 3, 5, 6};
    cout << "First repeating: " << firstRepeating(arr) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int firstRepeating(int[] arr) {
        Set<Integer> seen = new HashSet<>();
        int ansIdx = -1;
        for (int i = arr.length - 1; i >= 0; i--) {
            if (seen.contains(arr[i])) ansIdx = i;
            else seen.add(arr[i]);
        }
        return ansIdx == -1 ? -1 : arr[ansIdx];
    }

    public static void main(String[] args) {
        int[] arr = {10, 5, 3, 4, 3, 5, 6};
        System.out.println("First repeating: " + firstRepeating(arr));
    }
}`,
          python: `def first_repeating(arr: list[int]) -> int:
    seen = set()
    ans_idx = -1
    for i in range(len(arr) - 1, -1, -1):
        if arr[i] in seen:
            ans_idx = i
        else:
            seen.add(arr[i])
    return -1 if ans_idx == -1 else arr[ans_idx]


if __name__ == "__main__":
    arr = [10, 5, 3, 4, 3, 5, 6]
    print("First repeating:", first_repeating(arr))`
        }
      },
      {
        id: 'hash-5',
        title: 'Check if two arrays are equal using hashing.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Two arrays are equal as multisets if they have the same length and identical element frequencies. Increment counts for the first array, decrement for the second, and return false if any count drops below zero.',
        sampleInput: 'a = [1, 2, 5, 4, 0, 2], b = [2, 4, 5, 0, 1, 2]',
        sampleOutput: 'Arrays equal: true',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

bool arraysEqual(const vector<int>& a, const vector<int>& b) {
    if (a.size() != b.size()) return false;
    unordered_map<int, int> count;
    for (int x : a) count[x]++;
    for (int x : b) {
        if (--count[x] < 0) return false;
    }
    return true;
}

int main() {
    vector<int> a = {1, 2, 5, 4, 0, 2};
    vector<int> b = {2, 4, 5, 0, 1, 2};
    cout << "Arrays equal: " << (arraysEqual(a, b) ? "true" : "false") << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static boolean arraysEqual(int[] a, int[] b) {
        if (a.length != b.length) return false;
        Map<Integer, Integer> count = new HashMap<>();
        for (int x : a) count.put(x, count.getOrDefault(x, 0) + 1);
        for (int x : b) {
            int next = count.getOrDefault(x, 0) - 1;
            if (next < 0) return false;
            count.put(x, next);
        }
        return true;
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 5, 4, 0, 2};
        int[] b = {2, 4, 5, 0, 1, 2};
        System.out.println("Arrays equal: " + arraysEqual(a, b));
    }
}`,
          python: `from collections import Counter


def arrays_equal(a: list[int], b: list[int]) -> bool:
    return len(a) == len(b) and Counter(a) == Counter(b)


if __name__ == "__main__":
    a = [1, 2, 5, 4, 0, 2]
    b = [2, 4, 5, 0, 1, 2]
    print("Arrays equal:", arrays_equal(a, b))`
        }
      },
      {
        id: 'hash-6',
        title: 'Find the intersection of two arrays using a hash set.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Insert all elements of the first array into a hash set, then scan the second array. Whenever an element exists in the set, add it to the result and erase it from the set so duplicates are reported only once.',
        sampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 5]',
        sampleOutput: 'Intersection: [2, 4]',
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(min(n, m))',
        solutions: {
          cpp: `#include <iostream>
#include <unordered_set>
#include <vector>
using namespace std;

vector<int> intersection(const vector<int>& a, const vector<int>& b) {
    unordered_set<int> setA(a.begin(), a.end());
    vector<int> result;
    for (int x : b) {
        if (setA.erase(x)) result.push_back(x);
    }
    return result;
}

int main() {
    vector<int> a = {1, 2, 2, 3, 4};
    vector<int> b = {2, 2, 4, 5};
    vector<int> res = intersection(a, b);
    cout << "Intersection: ";
    for (int x : res) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static List<Integer> intersection(int[] a, int[] b) {
        Set<Integer> setA = new HashSet<>();
        for (int x : a) setA.add(x);
        List<Integer> result = new ArrayList<>();
        for (int x : b) {
            if (setA.remove(x)) result.add(x);
        }
        return result;
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 2, 3, 4};
        int[] b = {2, 2, 4, 5};
        System.out.println("Intersection: " + intersection(a, b));
    }
}`,
          python: `def intersection(a: list[int], b: list[int]) -> list[int]:
    return list(set(a) & set(b))


if __name__ == "__main__":
    a = [1, 2, 2, 3, 4]
    b = [2, 2, 4, 5]
    print("Intersection:", intersection(a, b))`
        }
      },
      {
        id: 'hash-7',
        title: 'Find the longest subarray with sum zero using hashing.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'If the same running prefix sum appears at indices i and j (i < j), the subarray (i, j] sums to zero. Store only the earliest index where each prefix sum occurs (seeding sum 0 at index -1) and maximize j - firstIndex.',
        sampleInput: 'arr = [15, -2, 2, -8, 1, 7, 10, 23]',
        sampleOutput: 'Longest zero-sum subarray length: 5',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int longestZeroSumSubarray(const vector<int>& arr) {
    unordered_map<long long, int> firstSeen;
    firstSeen[0] = -1;
    long long sum = 0;
    int best = 0;
    for (int i = 0; i < (int)arr.size(); i++) {
        sum += arr[i];
        if (firstSeen.count(sum)) best = max(best, i - firstSeen[sum]);
        else firstSeen[sum] = i;
    }
    return best;
}

int main() {
    vector<int> arr = {15, -2, 2, -8, 1, 7, 10, 23};
    cout << "Longest zero-sum subarray length: " << longestZeroSumSubarray(arr) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int longestZeroSumSubarray(int[] arr) {
        Map<Long, Integer> firstSeen = new HashMap<>();
        firstSeen.put(0L, -1);
        long sum = 0;
        int best = 0;
        for (int i = 0; i < arr.length; i++) {
            sum += arr[i];
            if (firstSeen.containsKey(sum)) best = Math.max(best, i - firstSeen.get(sum));
            else firstSeen.put(sum, i);
        }
        return best;
    }

    public static void main(String[] args) {
        int[] arr = {15, -2, 2, -8, 1, 7, 10, 23};
        System.out.println("Longest zero-sum subarray length: " + longestZeroSumSubarray(arr));
    }
}`,
          python: `def longest_zero_sum_subarray(arr: list[int]) -> int:
    first_seen = {0: -1}
    total = 0
    best = 0
    for i, x in enumerate(arr):
        total += x
        if total in first_seen:
            best = max(best, i - first_seen[total])
        else:
            first_seen[total] = i
    return best


if __name__ == "__main__":
    arr = [15, -2, 2, -8, 1, 7, 10, 23]
    print("Longest zero-sum subarray length:", longest_zero_sum_subarray(arr))`
        }
      },
      {
        id: 'hash-8',
        title: 'Find the count of subarrays with a given sum using hashing.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Maintain a running prefix sum and a map of prefix-sum frequencies (initialized with {0: 1}). At each element, add freq[prefixSum - k] to the answer because each prior occurrence marks a valid subarray ending here with sum k.',
        sampleInput: 'arr = [1, 2, 3, -3, 3], k = 3',
        sampleOutput: 'Subarrays with sum 3: 5',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int countSubarraysWithSum(const vector<int>& arr, int k) {
    unordered_map<long long, int> freq;
    freq[0] = 1;
    long long sum = 0;
    int count = 0;
    for (int x : arr) {
        sum += x;
        if (freq.count(sum - k)) count += freq[sum - k];
        freq[sum]++;
    }
    return count;
}

int main() {
    vector<int> arr = {1, 2, 3, -3, 3};
    int k = 3;
    cout << "Subarrays with sum " << k << ": " << countSubarraysWithSum(arr, k) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int countSubarraysWithSum(int[] arr, int k) {
        Map<Long, Integer> freq = new HashMap<>();
        freq.put(0L, 1);
        long sum = 0;
        int count = 0;
        for (int x : arr) {
            sum += x;
            count += freq.getOrDefault(sum - k, 0);
            freq.put(sum, freq.getOrDefault(sum, 0) + 1);
        }
        return count;
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, -3, 3};
        int k = 3;
        System.out.println("Subarrays with sum " + k + ": " + countSubarraysWithSum(arr, k));
    }
}`,
          python: `from collections import defaultdict


def count_subarrays_with_sum(arr: list[int], k: int) -> int:
    freq: dict[int, int] = defaultdict(int)
    freq[0] = 1
    total = 0
    count = 0
    for x in arr:
        total += x
        count += freq[total - k]
        freq[total] += 1
    return count


if __name__ == "__main__":
    arr = [1, 2, 3, -3, 3]
    k = 3
    print(f"Subarrays with sum {k}:", count_subarrays_with_sum(arr, k))`
        }
      },
      {
        id: 'hash-9',
        title: 'Check if a string has all unique characters using hashing.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Insert each character into a hash set as you iterate through the string. If a character is already present, return false immediately; otherwise all characters are unique.',
        sampleInput: '"abcdef", "hello"',
        sampleOutput: '"abcdef": true, "hello": false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(min(n, |Σ|))',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <unordered_set>
using namespace std;

bool hasAllUnique(const string& s) {
    unordered_set<char> seen;
    for (char c : s) {
        if (!seen.insert(c).second) return false;
    }
    return true;
}

int main() {
    cout << "\\"abcdef\\": " << (hasAllUnique("abcdef") ? "true" : "false") << endl;
    cout << "\\"hello\\": " << (hasAllUnique("hello") ? "true" : "false") << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static boolean hasAllUnique(String s) {
        Set<Character> seen = new HashSet<>();
        for (int i = 0; i < s.length(); i++) {
            if (!seen.add(s.charAt(i))) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println("\\"abcdef\\": " + hasAllUnique("abcdef"));
        System.out.println("\\"hello\\": " + hasAllUnique("hello"));
    }
}`,
          python: `def has_all_unique(s: str) -> bool:
    return len(set(s)) == len(s)


if __name__ == "__main__":
    print("'abcdef':", has_all_unique("abcdef"))
    print("'hello':", has_all_unique("hello"))`
        }
      },
      {
        id: 'hash-10',
        title: 'Find the most frequent element in an array using a hash map.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Count occurrences of every element in a hash map while updating the element with the highest count seen so far in the same single pass.',
        sampleInput: 'arr = [1, 3, 2, 1, 4, 1, 3, 3, 3]',
        sampleOutput: 'Most frequent: 3',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int mostFrequent(const vector<int>& arr) {
    if (arr.empty()) return -1;
    unordered_map<int, int> freq;
    int bestVal = arr[0], bestCount = 0;
    for (int x : arr) {
        int c = ++freq[x];
        if (c > bestCount) {
            bestCount = c;
            bestVal = x;
        }
    }
    return bestVal;
}

int main() {
    vector<int> arr = {1, 3, 2, 1, 4, 1, 3, 3, 3};
    cout << "Most frequent: " << mostFrequent(arr) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int mostFrequent(int[] arr) {
        if (arr.length == 0) return -1;
        Map<Integer, Integer> freq = new HashMap<>();
        int bestVal = arr[0], bestCount = 0;
        for (int x : arr) {
            int c = freq.getOrDefault(x, 0) + 1;
            freq.put(x, c);
            if (c > bestCount) {
                bestCount = c;
                bestVal = x;
            }
        }
        return bestVal;
    }

    public static void main(String[] args) {
        int[] arr = {1, 3, 2, 1, 4, 1, 3, 3, 3};
        System.out.println("Most frequent: " + mostFrequent(arr));
    }
}`,
          python: `from collections import Counter


def most_frequent(arr: list[int]) -> int:
    return Counter(arr).most_common(1)[0][0]


if __name__ == "__main__":
    arr = [1, 3, 2, 1, 4, 1, 3, 3, 3]
    print("Most frequent:", most_frequent(arr))`
        }
      },
      {
        id: 'hash-11',
        title: 'Implement a simple hash map from scratch.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Use a fixed array of bucket lists (separate chaining) indexed by hash(key) mod capacity. Support put, get, and remove by scanning the small chain at the key bucket, giving O(1) average operations when the load factor stays low.',
        sampleInput: 'cap = 16; put(1, 10), put(17, 20), get(1), get(17), put(1, 99), get(1), remove(17), get(17)',
        sampleOutput: 'get(1): 10, get(17): 20, get(1) after update: 99, get(17) after remove: -1',
        timeComplexity: 'O(1) average / O(n) worst',
        spaceComplexity: 'O(n + capacity)',
        solutions: {
          cpp: `#include <iostream>
#include <list>
#include <utility>
#include <vector>
using namespace std;

class SimpleHashMap {
    vector<list<pair<int, int>>> buckets;
    int idx(int key) const {
        int cap = (int)buckets.size();
        return ((key % cap) + cap) % cap;
    }
public:
    explicit SimpleHashMap(int cap = 1009) : buckets(cap) {}

    void put(int key, int val) {
        auto& chain = buckets[idx(key)];
        for (auto& p : chain) {
            if (p.first == key) {
                p.second = val;
                return;
            }
        }
        chain.emplace_back(key, val);
    }

    int get(int key) const {
        for (const auto& p : buckets[idx(key)]) {
            if (p.first == key) return p.second;
        }
        return -1;
    }

    void remove(int key) {
        auto& chain = buckets[idx(key)];
        for (auto it = chain.begin(); it != chain.end(); ++it) {
            if (it->first == key) {
                chain.erase(it);
                return;
            }
        }
    }
};

int main() {
    SimpleHashMap map(16);
    map.put(1, 10);
    map.put(17, 20); // collides with 1 mod 16
    cout << "get(1): " << map.get(1) << endl;
    cout << "get(17): " << map.get(17) << endl;
    map.put(1, 99);
    cout << "get(1) after update: " << map.get(1) << endl;
    map.remove(17);
    cout << "get(17) after remove: " << map.get(17) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class SimpleHashMap {
        private static class Entry {
            int key, val;
            Entry(int key, int val) {
                this.key = key;
                this.val = val;
            }
        }

        private final List<Entry>[] buckets;

        @SuppressWarnings("unchecked")
        public SimpleHashMap(int cap) {
            buckets = new LinkedList[cap];
            for (int i = 0; i < cap; i++) buckets[i] = new LinkedList<>();
        }

        private int idx(int key) {
            return Math.floorMod(key, buckets.length);
        }

        public void put(int key, int val) {
            List<Entry> chain = buckets[idx(key)];
            for (Entry e : chain) {
                if (e.key == key) {
                    e.val = val;
                    return;
                }
            }
            chain.add(new Entry(key, val));
        }

        public int get(int key) {
            for (Entry e : buckets[idx(key)]) {
                if (e.key == key) return e.val;
            }
            return -1;
        }

        public void remove(int key) {
            buckets[idx(key)].removeIf(e -> e.key == key);
        }
    }

    public static void main(String[] args) {
        SimpleHashMap map = new SimpleHashMap(16);
        map.put(1, 10);
        map.put(17, 20);
        System.out.println("get(1): " + map.get(1));
        System.out.println("get(17): " + map.get(17));
        map.put(1, 99);
        System.out.println("get(1) after update: " + map.get(1));
        map.remove(17);
        System.out.println("get(17) after remove: " + map.get(17));
    }
}`,
          python: `class SimpleHashMap:
    def __init__(self, cap: int = 1009) -> None:
        self.buckets: list[list[list[int]]] = [[] for _ in range(cap)]

    def _idx(self, key: int) -> int:
        return key % len(self.buckets)

    def put(self, key: int, val: int) -> None:
        chain = self.buckets[self._idx(key)]
        for pair in chain:
            if pair[0] == key:
                pair[1] = val
                return
        chain.append([key, val])

    def get(self, key: int) -> int:
        for k, v in self.buckets[self._idx(key)]:
            if k == key:
                return v
        return -1

    def remove(self, key: int) -> None:
        chain = self.buckets[self._idx(key)]
        for i, (k, _) in enumerate(chain):
            if k == key:
                chain.pop(i)
                return


if __name__ == "__main__":
    mp = SimpleHashMap(16)
    mp.put(1, 10)
    mp.put(17, 20)
    print("get(1):", mp.get(1))
    print("get(17):", mp.get(17))
    mp.put(1, 99)
    print("get(1) after update:", mp.get(1))
    mp.remove(17)
    print("get(17) after remove:", mp.get(17))`
        }
      },
      {
        id: 'hash-12',
        title: 'Find pairs with a given sum using hashing.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Scan the array once while storing previously seen numbers in a hash set. For each element x, check if target - x has already been seen; if so, record the pair (target - x, x).',
        sampleInput: 'arr = [2, 7, 4, -1, 5, 11], target = 6',
        sampleOutput: 'Pairs summing to 6: (2, 4), (7, -1)',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <unordered_set>
#include <utility>
#include <vector>
using namespace std;

vector<pair<int, int>> findPairsWithSum(const vector<int>& arr, int target) {
    unordered_set<int> seen;
    vector<pair<int, int>> pairs;
    for (int x : arr) {
        int need = target - x;
        if (seen.count(need)) pairs.emplace_back(need, x);
        seen.insert(x);
    }
    return pairs;
}

int main() {
    vector<int> arr = {2, 7, 4, -1, 5, 11};
    int target = 6;
    auto pairs = findPairsWithSum(arr, target);
    cout << "Pairs summing to " << target << ": ";
    for (const auto& p : pairs) {
        cout << "(" << p.first << ", " << p.second << ") ";
    }
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static List<int[]> findPairsWithSum(int[] arr, int target) {
        Set<Integer> seen = new HashSet<>();
        List<int[]> pairs = new ArrayList<>();
        for (int x : arr) {
            int need = target - x;
            if (seen.contains(need)) pairs.add(new int[]{need, x});
            seen.add(x);
        }
        return pairs;
    }

    public static void main(String[] args) {
        int[] arr = {2, 7, 4, -1, 5, 11};
        int target = 6;
        List<int[]> pairs = findPairsWithSum(arr, target);
        StringBuilder sb = new StringBuilder();
        for (int[] p : pairs) sb.append(Arrays.toString(p)).append(" ");
        System.out.println("Pairs summing to " + target + ": " + sb.toString().trim());
    }
}`,
          python: `def find_pairs_with_sum(arr: list[int], target: int) -> list[tuple[int, int]]:
    seen = set()
    pairs = []
    for x in arr:
        need = target - x
        if need in seen:
            pairs.append((need, x))
        seen.add(x)
    return pairs


if __name__ == "__main__":
    arr = [2, 7, 4, -1, 5, 11]
    target = 6
    print(f"Pairs summing to {target}:", find_pairs_with_sum(arr, target))`
        }
      },
      {
        id: 'hash-13',
        title: 'Group anagrams together using hashing.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Anagrams share the exact same sorted character sequence. Map each sorted canonical key to the list of words matching it, then return the grouped lists.',
        sampleInput: 'words = ["eat", "tea", "tan", "ate", "nat", "bat"]',
        sampleOutput: '[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]',
        timeComplexity: 'O(n · k log k)',
        spaceComplexity: 'O(n · k)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

vector<vector<string>> groupAnagrams(const vector<string>& words) {
    unordered_map<string, vector<string>> groups;
    for (const string& w : words) {
        string key = w;
        sort(key.begin(), key.end());
        groups[key].push_back(w);
    }
    vector<vector<string>> result;
    for (auto& kv : groups) result.push_back(move(kv.second));
    return result;
}

int main() {
    vector<string> words = {"eat", "tea", "tan", "ate", "nat", "bat"};
    auto groups = groupAnagrams(words);
    for (const auto& g : groups) {
        cout << "[ ";
        for (const auto& w : g) cout << w << " ";
        cout << "]" << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static List<List<String>> groupAnagrams(String[] words) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String w : words) {
            char[] chars = w.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);
            groups.computeIfAbsent(key, k -> new ArrayList<>()).add(w);
        }
        return new ArrayList<>(groups.values());
    }

    public static void main(String[] args) {
        String[] words = {"eat", "tea", "tan", "ate", "nat", "bat"};
        System.out.println("Grouped anagrams: " + groupAnagrams(words));
    }
}`,
          python: `from collections import defaultdict


def group_anagrams(words: list[str]) -> list[list[str]]:
    groups: dict[str, list[str]] = defaultdict(list)
    for w in words:
        key = "".join(sorted(w))
        groups[key].append(w)
    return list(groups.values())


if __name__ == "__main__":
    words = ["eat", "tea", "tan", "ate", "nat", "bat"]
    print("Grouped anagrams:", group_anagrams(words))`
        }
      },
      {
        id: 'hash-14',
        title: 'Find the first unique character in a string using hashing.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Make two linear passes: first count the frequency of every character in a hash map, then scan the string from index 0 and return the first index whose count is 1 (or -1 if none exists).',
        sampleInput: 's = "leetcode"',
        sampleOutput: 'First unique char index in "leetcode": 0',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(|Σ|)',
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
    cout << "First unique char index in \\"" << s << "\\": " << firstUniqueChar(s) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int firstUniqueChar(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }
        for (int i = 0; i < s.length(); i++) {
            if (freq.get(s.charAt(i)) == 1) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        String s = "leetcode";
        System.out.println("First unique char index in \\"" + s + "\\": " + firstUniqueChar(s));
    }
}`,
          python: `from collections import Counter


def first_unique_char(s: str) -> int:
    freq = Counter(s)
    for i, ch in enumerate(s):
        if freq[ch] == 1:
            return i
    return -1


if __name__ == "__main__":
    s = "leetcode"
    print(f"First unique char index in '{s}':", first_unique_char(s))`
        }
      },
      {
        id: 'hash-15',
        title: 'Check if an array contains duplicate elements within k distance.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Maintain a sliding window hash set of at most the last k elements. Before inserting arr[i], check if it is already in the set; if the window exceeds size k, remove arr[i - k].',
        sampleInput: 'arr = [1, 2, 3, 1], k = 3',
        sampleOutput: 'Contains nearby duplicate: true',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(min(n, k))',
        solutions: {
          cpp: `#include <iostream>
#include <unordered_set>
#include <vector>
using namespace std;

bool containsNearbyDuplicate(const vector<int>& arr, int k) {
    unordered_set<int> window;
    for (int i = 0; i < (int)arr.size(); i++) {
        if (window.count(arr[i])) return true;
        window.insert(arr[i]);
        if ((int)window.size() > k) window.erase(arr[i - k]);
    }
    return false;
}

int main() {
    vector<int> arr = {1, 2, 3, 1};
    int k = 3;
    cout << "Contains nearby duplicate: "
         << (containsNearbyDuplicate(arr, k) ? "true" : "false") << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static boolean containsNearbyDuplicate(int[] arr, int k) {
        Set<Integer> window = new HashSet<>();
        for (int i = 0; i < arr.length; i++) {
            if (!window.add(arr[i])) return true;
            if (window.size() > k) window.remove(arr[i - k]);
        }
        return false;
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 1};
        int k = 3;
        System.out.println("Contains nearby duplicate: " + containsNearbyDuplicate(arr, k));
    }
}`,
          python: `def contains_nearby_duplicate(arr: list[int], k: int) -> bool:
    window = set()
    for i, x in enumerate(arr):
        if x in window:
            return True
        window.add(x)
        if len(window) > k:
            window.remove(arr[i - k])
    return False


if __name__ == "__main__":
    arr = [1, 2, 3, 1]
    k = 3
    print("Contains nearby duplicate:", contains_nearby_duplicate(arr, k))`
        }
      }
    ]
  },
  {
    id: 'two-pointers',
    order: 8,
    title: 'Two Pointers',
    icon: '⇄',
    description: 'In-place array scans, 2Sum/3Sum, rainwater, and fast/slow pointers.',
    questions: [
      {
        id: 'tp-1',
        title: 'Two Sum problem (sorted array).',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Place pointers at the start and end of the sorted array. If their sum is too small, advance the left pointer; if too large, decrement the right pointer until the target sum is found.',
        sampleInput: 'arr = [2, 7, 11, 15], target = 9',
        sampleOutput: 'Indices: [0, 1]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> twoSumSorted(const vector<int>& arr, int target) {
    int l = 0, r = (int)arr.size() - 1;
    while (l < r) {
        long long sum = (long long)arr[l] + arr[r];
        if (sum == target) return {l, r};
        if (sum < target) l++;
        else r--;
    }
    return {-1, -1};
}

int main() {
    vector<int> arr = {2, 7, 11, 15};
    int target = 9;
    vector<int> ans = twoSumSorted(arr, target);
    cout << "Indices: [" << ans[0] << ", " << ans[1] << "]" << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int[] twoSumSorted(int[] arr, int target) {
        int l = 0, r = arr.length - 1;
        while (l < r) {
            long sum = (long)arr[l] + arr[r];
            if (sum == target) return new int[]{l, r};
            if (sum < target) l++;
            else r--;
        }
        return new int[]{-1, -1};
    }

    public static void main(String[] args) {
        int[] arr = {2, 7, 11, 15};
        int target = 9;
        System.out.println("Indices: " + Arrays.toString(twoSumSorted(arr, target)));
    }
}`,
          python: `def two_sum_sorted(arr: list[int], target: int) -> list[int]:
    l, r = 0, len(arr) - 1
    while l < r:
        s = arr[l] + arr[r]
        if s == target:
            return [l, r]
        if s < target:
            l += 1
        else:
            r -= 1
    return [-1, -1]


if __name__ == "__main__":
    arr = [2, 7, 11, 15]
    target = 9
    print("Indices:", two_sum_sorted(arr, target))`
        }
      },
      {
        id: 'tp-2',
        title: 'Three Sum problem.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Sort the array, fix one element arr[i], and use two pointers on [i + 1, n - 1] to find pairs summing to -arr[i]. Skip duplicate values for i, l, and r to emit only unique triplets.',
        sampleInput: 'arr = [-1, 0, 1, 2, -1, -4]',
        sampleOutput: 'Triplets: [[-1, -1, 2], [-1, 0, 1]]',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1) extra',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

vector<vector<int>> threeSum(vector<int>& arr) {
    sort(arr.begin(), arr.end());
    vector<vector<int>> res;
    int n = (int)arr.size();
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && arr[i] == arr[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int sum = arr[i] + arr[l] + arr[r];
            if (sum == 0) {
                res.push_back({arr[i], arr[l], arr[r]});
                while (l < r && arr[l] == arr[l + 1]) l++;
                while (l < r && arr[r] == arr[r - 1]) r--;
                l++; r--;
            } else if (sum < 0) l++;
            else r--;
        }
    }
    return res;
}

int main() {
    vector<int> arr = {-1, 0, 1, 2, -1, -4};
    auto triplets = threeSum(arr);
    cout << "Triplets: ";
    for (const auto& t : triplets) {
        cout << "[" << t[0] << ", " << t[1] << ", " << t[2] << "] ";
    }
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static List<List<Integer>> threeSum(int[] arr) {
        Arrays.sort(arr);
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < arr.length - 2; i++) {
            if (i > 0 && arr[i] == arr[i - 1]) continue;
            int l = i + 1, r = arr.length - 1;
            while (l < r) {
                int sum = arr[i] + arr[l] + arr[r];
                if (sum == 0) {
                    res.add(Arrays.asList(arr[i], arr[l], arr[r]));
                    while (l < r && arr[l] == arr[l + 1]) l++;
                    while (l < r && arr[r] == arr[r - 1]) r--;
                    l++; r--;
                } else if (sum < 0) l++;
                else r--;
            }
        }
        return res;
    }

    public static void main(String[] args) {
        int[] arr = {-1, 0, 1, 2, -1, -4};
        System.out.println("Triplets: " + threeSum(arr));
    }
}`,
          python: `def three_sum(arr: list[int]) -> list[list[int]]:
    arr.sort()
    res = []
    n = len(arr)
    for i in range(n - 2):
        if i > 0 and arr[i] == arr[i - 1]:
            continue
        l, r = i + 1, n - 1
        while l < r:
            s = arr[i] + arr[l] + arr[r]
            if s == 0:
                res.append([arr[i], arr[l], arr[r]])
                while l < r and arr[l] == arr[l + 1]:
                    l += 1
                while l < r and arr[r] == arr[r - 1]:
                    r -= 1
                l += 1
                r -= 1
            elif s < 0:
                l += 1
            else:
                r -= 1
    return res


if __name__ == "__main__":
    arr = [-1, 0, 1, 2, -1, -4]
    print("Triplets:", three_sum(arr))`
        }
      },
      {
        id: 'tp-3',
        title: 'Remove duplicates from a sorted array using two pointers.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Use a slow write pointer and a fast read pointer. Whenever the fast pointer sees a value different from the last written unique element, write it to the slow position and advance.',
        sampleInput: 'arr = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]',
        sampleOutput: 'New length: 5, Unique: [0, 1, 2, 3, 4]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int removeDuplicates(vector<int>& arr) {
    if (arr.empty()) return 0;
    int slow = 1;
    for (int fast = 1; fast < (int)arr.size(); fast++) {
        if (arr[fast] != arr[slow - 1]) arr[slow++] = arr[fast];
    }
    return slow;
}

int main() {
    vector<int> arr = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};
    int len = removeDuplicates(arr);
    cout << "New length: " << len << ", Unique: ";
    for (int i = 0; i < len; i++) cout << arr[i] << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int removeDuplicates(int[] arr) {
        if (arr.length == 0) return 0;
        int slow = 1;
        for (int fast = 1; fast < arr.length; fast++) {
            if (arr[fast] != arr[slow - 1]) arr[slow++] = arr[fast];
        }
        return slow;
    }

    public static void main(String[] args) {
        int[] arr = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};
        int len = removeDuplicates(arr);
        System.out.println("New length: " + len + ", Unique: " + Arrays.toString(Arrays.copyOf(arr, len)));
    }
}`,
          python: `def remove_duplicates(arr: list[int]) -> int:
    if not arr:
        return 0
    slow = 1
    for fast in range(1, len(arr)):
        if arr[fast] != arr[slow - 1]:
            arr[slow] = arr[fast]
            slow += 1
    return slow


if __name__ == "__main__":
    arr = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
    length = remove_duplicates(arr)
    print(f"New length: {length}, Unique:", arr[:length])`
        }
      },
      {
        id: 'tp-4',
        title: 'Check if a string is a palindrome using two pointers.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Compare characters from both ends moving inward, skipping non-alphanumeric characters and comparing case-insensitively. Return false on the first mismatch.',
        sampleInput: 's = "A man, a plan, a canal: Panama"',
        sampleOutput: 'Is palindrome: true',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <cctype>
#include <iostream>
#include <string>
using namespace std;

bool isPalindrome(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        while (l < r && !isalnum((unsigned char)s[l])) l++;
        while (l < r && !isalnum((unsigned char)s[r])) r--;
        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) return false;
        l++; r--;
    }
    return true;
}

int main() {
    string s = "A man, a plan, a canal: Panama";
    cout << "Is palindrome: " << (isPalindrome(s) ? "true" : "false") << endl;
    return 0;
}`,
          java: `public class Main {
    public static boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) {
                return false;
            }
            l++; r--;
        }
        return true;
    }

    public static void main(String[] args) {
        String s = "A man, a plan, a canal: Panama";
        System.out.println("Is palindrome: " + isPalindrome(s));
    }
}`,
          python: `def is_palindrome(s: str) -> bool:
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
    s = "A man, a plan, a canal: Panama"
    print("Is palindrome:", is_palindrome(s))`
        }
      },
      {
        id: 'tp-5',
        title: 'Find the pair with a given difference.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Sort the array and advance two same-direction pointers i and j (i < j). If arr[j] - arr[i] is smaller than |diff|, move j forward; if larger, move i forward (keeping j ahead of i).',
        sampleInput: 'arr = [5, 20, 3, 2, 50, 80], diff = 78',
        sampleOutput: 'Pair: [2, 80]',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1) extra',
        solutions: {
          cpp: `#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

vector<int> pairWithDifference(vector<int>& arr, int diff) {
    sort(arr.begin(), arr.end());
    int target = abs(diff);
    int i = 0, j = 1, n = (int)arr.size();
    while (j < n) {
        int cur = arr[j] - arr[i];
        if (i != j && cur == target) return {arr[i], arr[j]};
        if (cur < target) j++;
        else i++;
        if (i == j) j++;
    }
    return {};
}

int main() {
    vector<int> arr = {5, 20, 3, 2, 50, 80};
    int diff = 78;
    vector<int> ans = pairWithDifference(arr, diff);
    if (!ans.empty()) {
        cout << "Pair: (" << ans[0] << ", " << ans[1] << ")" << endl;
    } else {
        cout << "No pair found" << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int[] pairWithDifference(int[] arr, int diff) {
        Arrays.sort(arr);
        int target = Math.abs(diff);
        int i = 0, j = 1;
        while (j < arr.length) {
            int cur = arr[j] - arr[i];
            if (i != j && cur == target) return new int[]{arr[i], arr[j]};
            if (cur < target) j++;
            else i++;
            if (i == j) j++;
        }
        return new int[]{};
    }

    public static void main(String[] args) {
        int[] arr = {5, 20, 3, 2, 50, 80};
        int diff = 78;
        System.out.println("Pair: " + Arrays.toString(pairWithDifference(arr, diff)));
    }
}`,
          python: `def pair_with_difference(arr: list[int], diff: int) -> list[int]:
    arr.sort()
    target = abs(diff)
    i, j = 0, 1
    while j < len(arr):
        cur = arr[j] - arr[i]
        if i != j and cur == target:
            return [arr[i], arr[j]]
        if cur < target:
            j += 1
        else:
            i += 1
        if i == j:
            j += 1
    return []


if __name__ == "__main__":
    arr = [5, 20, 3, 2, 50, 80]
    diff = 78
    print("Pair:", pair_with_difference(arr, diff))`
        }
      },
      {
        id: 'tp-6',
        title: 'Container with most water problem.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Start with pointers at both ends and compute area = min(h[l], h[r]) * (r - l). Always move the pointer at the shorter line inward, since moving the taller line can only shrink width without raising the limiting height.',
        sampleInput: 'heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]',
        sampleOutput: 'Max area: 49',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int maxArea(const vector<int>& h) {
    int l = 0, r = (int)h.size() - 1, best = 0;
    while (l < r) {
        best = max(best, min(h[l], h[r]) * (r - l));
        if (h[l] < h[r]) l++;
        else r--;
    }
    return best;
}

int main() {
    vector<int> heights = {1, 8, 6, 2, 5, 4, 8, 3, 7};
    cout << "Max area: " << maxArea(heights) << endl;
    return 0;
}`,
          java: `public class Main {
    public static int maxArea(int[] h) {
        int l = 0, r = h.length - 1, best = 0;
        while (l < r) {
            best = Math.max(best, Math.min(h[l], h[r]) * (r - l));
            if (h[l] < h[r]) l++;
            else r--;
        }
        return best;
    }

    public static void main(String[] args) {
        int[] heights = {1, 8, 6, 2, 5, 4, 8, 3, 7};
        System.out.println("Max area: " + maxArea(heights));
    }
}`,
          python: `def max_area(h: list[int]) -> int:
    l, r = 0, len(h) - 1
    best = 0
    while l < r:
        best = max(best, min(h[l], h[r]) * (r - l))
        if h[l] < h[r]:
            l += 1
        else:
            r -= 1
    return best


if __name__ == "__main__":
    heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]
    print("Max area:", max_area(heights))`
        }
      },
      {
        id: 'tp-7',
        title: 'Trapping rain water problem.',
        difficulty: 'Hard',
        kind: 'code',
        explanation:
          'Track leftMax and rightMax while moving two pointers inward. Whichever side has the smaller current height determines the trapped water at that index, because the opposite side is guaranteed to have a boundary at least as tall.',
        sampleInput: 'height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]',
        sampleOutput: 'Trapped water: 6',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int trap(const vector<int>& h) {
    int l = 0, r = (int)h.size() - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    while (l < r) {
        if (h[l] <= h[r]) {
            if (h[l] >= leftMax) leftMax = h[l];
            else water += leftMax - h[l];
            l++;
        } else {
            if (h[r] >= rightMax) rightMax = h[r];
            else water += rightMax - h[r];
            r--;
        }
    }
    return water;
}

int main() {
    vector<int> height = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};
    cout << "Trapped water: " << trap(height) << endl;
    return 0;
}`,
          java: `public class Main {
    public static int trap(int[] h) {
        int l = 0, r = h.length - 1;
        int leftMax = 0, rightMax = 0, water = 0;
        while (l < r) {
            if (h[l] <= h[r]) {
                if (h[l] >= leftMax) leftMax = h[l];
                else water += leftMax - h[l];
                l++;
            } else {
                if (h[r] >= rightMax) rightMax = h[r];
                else water += rightMax - h[r];
                r--;
            }
        }
        return water;
    }

    public static void main(String[] args) {
        int[] height = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};
        System.out.println("Trapped water: " + trap(height));
    }
}`,
          python: `def trap(h: list[int]) -> int:
    l, r = 0, len(h) - 1
    left_max = right_max = water = 0
    while l < r:
        if h[l] <= h[r]:
            if h[l] >= left_max:
                left_max = h[l]
            else:
                water += left_max - h[l]
            l += 1
        else:
            if h[r] >= right_max:
                right_max = h[r]
            else:
                water += right_max - h[r]
            r -= 1
    return water


if __name__ == "__main__":
    height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
    print("Trapped water:", trap(height))`
        }
      },
      {
        id: 'tp-8',
        title: 'Move all negative numbers to the beginning.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Partition in-place with a slow pointer marking the boundary of placed negatives and a scan pointer. Whenever a negative element is found, swap it into the slow position and advance both pointers.',
        sampleInput: 'arr = [1, -2, 3, -4, -5, 6, 7, -8]',
        sampleOutput: 'Rearranged: [-2, -4, -5, -8, 3, 6, 7, 1]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void moveNegativesFirst(vector<int>& arr) {
    int pos = 0;
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] < 0) swap(arr[pos++], arr[i]);
    }
}

int main() {
    vector<int> arr = {1, -2, 3, -4, -5, 6, 7, -8};
    moveNegativesFirst(arr);
    cout << "Rearranged: ";
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static void moveNegativesFirst(int[] arr) {
        int pos = 0;
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] < 0) {
                int temp = arr[pos];
                arr[pos] = arr[i];
                arr[i] = temp;
                pos++;
            }
        }
    }

    public static void main(String[] args) {
        int[] arr = {1, -2, 3, -4, -5, 6, 7, -8};
        moveNegativesFirst(arr);
        System.out.println("Rearranged: " + Arrays.toString(arr));
    }
}`,
          python: `def move_negatives_first(arr: list[int]) -> list[int]:
    pos = 0
    for i in range(len(arr)):
        if arr[i] < 0:
            arr[pos], arr[i] = arr[i], arr[pos]
            pos += 1
    return arr


if __name__ == "__main__":
    arr = [1, -2, 3, -4, -5, 6, 7, -8]
    print("Rearranged:", move_negatives_first(arr))`
        }
      },
      {
        id: 'tp-9',
        title: 'Find the closest pair to a target sum.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Sort the array (if not already sorted) and move two pointers inward from both ends. Track the pair minimizing |arr[l] + arr[r] - target| while steering the sum toward the target.',
        sampleInput: 'arr = [10, 22, 28, 29, 30, 40], target = 54',
        sampleOutput: 'Closest pair: [22, 30]',
        timeComplexity: 'O(n log n) / O(n) if pre-sorted',
        spaceComplexity: 'O(1) extra',
        solutions: {
          cpp: `#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <limits>
#include <vector>
using namespace std;

vector<int> closestPair(vector<int>& arr, int target) {
    sort(arr.begin(), arr.end());
    int l = 0, r = (int)arr.size() - 1;
    long long bestDiff = numeric_limits<long long>::max();
    vector<int> bestPair;
    while (l < r) {
        long long sum = (long long)arr[l] + arr[r];
        long long diff = llabs(sum - target);
        if (diff < bestDiff) {
            bestDiff = diff;
            bestPair = {arr[l], arr[r]};
        }
        if (sum < target) l++;
        else if (sum > target) r--;
        else break;
    }
    return bestPair;
}

int main() {
    vector<int> arr = {10, 22, 28, 29, 30, 40};
    int target = 54;
    vector<int> ans = closestPair(arr, target);
    cout << "Closest pair: (" << ans[0] << ", " << ans[1] << ")" << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int[] closestPair(int[] arr, int target) {
        Arrays.sort(arr);
        int l = 0, r = arr.length - 1;
        long bestDiff = Long.MAX_VALUE;
        int[] bestPair = new int[2];
        while (l < r) {
            long sum = (long)arr[l] + arr[r];
            long diff = Math.abs(sum - target);
            if (diff < bestDiff) {
                bestDiff = diff;
                bestPair[0] = arr[l];
                bestPair[1] = arr[r];
            }
            if (sum < target) l++;
            else if (sum > target) r--;
            else break;
        }
        return bestPair;
    }

    public static void main(String[] args) {
        int[] arr = {10, 22, 28, 29, 30, 40};
        int target = 54;
        System.out.println("Closest pair: " + Arrays.toString(closestPair(arr, target)));
    }
}`,
          python: `def closest_pair(arr: list[int], target: int) -> list[int]:
    arr.sort()
    l, r = 0, len(arr) - 1
    best_diff = float("inf")
    best_pair: list[int] = []
    while l < r:
        s = arr[l] + arr[r]
        diff = abs(s - target)
        if diff < best_diff:
            best_diff = diff
            best_pair = [arr[l], arr[r]]
        if s < target:
            l += 1
        elif s > target:
            r -= 1
        else:
            break
    return best_pair


if __name__ == "__main__":
    arr = [10, 22, 28, 29, 30, 40]
    target = 54
    print("Closest pair:", closest_pair(arr, target))`
        }
      },
      {
        id: 'tp-10',
        title: 'Merge two sorted arrays using two pointers.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Advance two pointers through arrays a and b, appending the smaller current element at each step. Once one array is exhausted, copy the remaining elements from the other.',
        sampleInput: 'a = [1, 3, 5, 7], b = [2, 4, 6, 8, 9]',
        sampleOutput: 'Merged: [1, 2, 3, 4, 5, 6, 7, 8, 9]',
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(n + m)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> mergeSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> out;
    out.reserve(a.size() + b.size());
    int i = 0, j = 0;
    while (i < (int)a.size() && j < (int)b.size()) {
        if (a[i] <= b[j]) out.push_back(a[i++]);
        else out.push_back(b[j++]);
    }
    while (i < (int)a.size()) out.push_back(a[i++]);
    while (j < (int)b.size()) out.push_back(b[j++]);
    return out;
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
    public static int[] mergeSorted(int[] a, int[] b) {
        int[] out = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length) {
            if (a[i] <= b[j]) out[k++] = a[i++];
            else out[k++] = b[j++];
        }
        while (i < a.length) out[k++] = a[i++];
        while (j < b.length) out[k++] = b[j++];
        return out;
    }

    public static void main(String[] args) {
        int[] a = {1, 3, 5, 7};
        int[] b = {2, 4, 6, 8, 9};
        System.out.println("Merged: " + Arrays.toString(mergeSorted(a, b)));
    }
}`,
          python: `def merge_sorted(a: list[int], b: list[int]) -> list[int]:
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    out.extend(a[i:])
    out.extend(b[j:])
    return out


if __name__ == "__main__":
    a = [1, 3, 5, 7]
    b = [2, 4, 6, 8, 9]
    print("Merged:", merge_sorted(a, b))`
        }
      },
      {
        id: 'tp-11',
        title: 'Find the longest subarray with at most k distinct elements.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Expand a sliding window with the right pointer while counting frequencies in a hash map. Whenever distinct keys exceed k, advance the left pointer and decrement/delete counts until the window is valid again.',
        sampleInput: 'arr = [1, 2, 1, 2, 3], k = 2',
        sampleOutput: 'Longest length (at most 2 distinct): 4',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int longestAtMostKDistinct(const vector<int>& arr, int k) {
    if (k == 0) return 0;
    unordered_map<int, int> freq;
    int l = 0, best = 0;
    for (int r = 0; r < (int)arr.size(); r++) {
        freq[arr[r]]++;
        while ((int)freq.size() > k) {
            if (--freq[arr[l]] == 0) freq.erase(arr[l]);
            l++;
        }
        best = max(best, r - l + 1);
    }
    return best;
}

int main() {
    vector<int> arr = {1, 2, 1, 2, 3};
    int k = 2;
    cout << "Longest length (at most " << k << " distinct): "
         << longestAtMostKDistinct(arr, k) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int longestAtMostKDistinct(int[] arr, int k) {
        if (k == 0) return 0;
        Map<Integer, Integer> freq = new HashMap<>();
        int l = 0, best = 0;
        for (int r = 0; r < arr.length; r++) {
            freq.put(arr[r], freq.getOrDefault(arr[r], 0) + 1);
            while (freq.size() > k) {
                int c = freq.get(arr[l]) - 1;
                if (c == 0) freq.remove(arr[l]);
                else freq.put(arr[l], c);
                l++;
            }
            best = Math.max(best, r - l + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 1, 2, 3};
        int k = 2;
        System.out.println("Longest length (at most " + k + " distinct): "
            + longestAtMostKDistinct(arr, k));
    }
}`,
          python: `from collections import defaultdict


def longest_at_most_k_distinct(arr: list[int], k: int) -> int:
    if k == 0:
        return 0
    freq: dict[int, int] = defaultdict(int)
    l = best = 0
    for r, x in enumerate(arr):
        freq[x] += 1
        while len(freq) > k:
            freq[arr[l]] -= 1
            if freq[arr[l]] == 0:
                del freq[arr[l]]
            l += 1
        best = max(best, r - l + 1)
    return best


if __name__ == "__main__":
    arr = [1, 2, 1, 2, 3]
    k = 2
    print(f"Longest length (at most {k} distinct):", longest_at_most_k_distinct(arr, k))`
        }
      },
      {
        id: 'tp-12',
        title: 'Sort colors (Dutch National Flag) using three pointers.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Maintain three regions with low, mid, and high pointers: [0..low-1] are 0s, [low..mid-1] are 1s, and [high+1..n-1] are 2s. Swap 0s to low (advancing low and mid), leave 1s (advancing mid), and swap 2s to high (decrementing only high so the swapped value is inspected).',
        sampleInput: 'colors = [2, 0, 2, 1, 1, 0]',
        sampleOutput: 'Sorted colors: [0, 0, 1, 1, 2, 2]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void sortColors(vector<int>& arr) {
    int low = 0, mid = 0, high = (int)arr.size() - 1;
    while (mid <= high) {
        if (arr[mid] == 0) swap(arr[low++], arr[mid++]);
        else if (arr[mid] == 1) mid++;
        else swap(arr[mid], arr[high--]);
    }
}

int main() {
    vector<int> colors = {2, 0, 2, 1, 1, 0};
    sortColors(colors);
    cout << "Sorted colors: ";
    for (int x : colors) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static void sortColors(int[] arr) {
        int low = 0, mid = 0, high = arr.length - 1;
        while (mid <= high) {
            if (arr[mid] == 0) {
                int temp = arr[low]; arr[low++] = arr[mid]; arr[mid++] = temp;
            } else if (arr[mid] == 1) {
                mid++;
            } else {
                int temp = arr[mid]; arr[mid] = arr[high]; arr[high--] = temp;
            }
        }
    }

    public static void main(String[] args) {
        int[] colors = {2, 0, 2, 1, 1, 0};
        sortColors(colors);
        System.out.println("Sorted colors: " + Arrays.toString(colors));
    }
}`,
          python: `def sort_colors(arr: list[int]) -> list[int]:
    low = mid = 0
    high = len(arr) - 1
    while mid <= high:
        if arr[mid] == 0:
            arr[low], arr[mid] = arr[mid], arr[low]
            low += 1
            mid += 1
        elif arr[mid] == 1:
            mid += 1
        else:
            arr[mid], arr[high] = arr[high], arr[mid]
            high -= 1
    return arr


if __name__ == "__main__":
    colors = [2, 0, 2, 1, 1, 0]
    print("Sorted colors:", sort_colors(colors))`
        }
      },
      {
        id: 'tp-13',
        title: 'Find the triplet with sum closest to a target.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Sort the array, fix each index i, and run two pointers on [i + 1, n - 1]. Update the closest sum whenever |sum - target| improves, and move the pointers to steer the sum toward target.',
        sampleInput: 'arr = [-1, 2, 1, -4], target = 1',
        sampleOutput: 'Closest triplet sum: 2',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1) extra',
        solutions: {
          cpp: `#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;

int threeSumClosest(vector<int>& arr, int target) {
    sort(arr.begin(), arr.end());
    int n = (int)arr.size();
    int closest = arr[0] + arr[1] + arr[2];
    for (int i = 0; i < n - 2; i++) {
        int l = i + 1, r = n - 1;
        while (l < r) {
            int sum = arr[i] + arr[l] + arr[r];
            if (abs(sum - target) < abs(closest - target)) closest = sum;
            if (sum < target) l++;
            else if (sum > target) r--;
            else return target;
        }
    }
    return closest;
}

int main() {
    vector<int> arr = {-1, 2, 1, -4};
    int target = 1;
    cout << "Closest triplet sum: " << threeSumClosest(arr, target) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int threeSumClosest(int[] arr, int target) {
        Arrays.sort(arr);
        int closest = arr[0] + arr[1] + arr[2];
        for (int i = 0; i < arr.length - 2; i++) {
            int l = i + 1, r = arr.length - 1;
            while (l < r) {
                int sum = arr[i] + arr[l] + arr[r];
                if (Math.abs(sum - target) < Math.abs(closest - target)) closest = sum;
                if (sum < target) l++;
                else if (sum > target) r--;
                else return target;
            }
        }
        return closest;
    }

    public static void main(String[] args) {
        int[] arr = {-1, 2, 1, -4};
        int target = 1;
        System.out.println("Closest triplet sum: " + threeSumClosest(arr, target));
    }
}`,
          python: `def three_sum_closest(arr: list[int], target: int) -> int:
    arr.sort()
    closest = arr[0] + arr[1] + arr[2]
    n = len(arr)
    for i in range(n - 2):
        l, r = i + 1, n - 1
        while l < r:
            s = arr[i] + arr[l] + arr[r]
            if abs(s - target) < abs(closest - target):
                closest = s
            if s < target:
                l += 1
            elif s > target:
                r -= 1
            else:
                return target
    return closest


if __name__ == "__main__":
    arr = [-1, 2, 1, -4]
    target = 1
    print("Closest triplet sum:", three_sum_closest(arr, target))`
        }
      },
      {
        id: 'tp-14',
        title: 'Remove elements in-place (e.g., remove all occurrences of a value).',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Scan with a fast pointer and copy every element not equal to val to the slow write pointer. The slow pointer value at the end equals the new logical length.',
        sampleInput: 'arr = [3, 2, 2, 3, 4, 3, 5], val = 3',
        sampleOutput: 'New length: 4, Remaining: [2, 2, 4, 5]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int removeElement(vector<int>& arr, int val) {
    int slow = 0;
    for (int fast = 0; fast < (int)arr.size(); fast++) {
        if (arr[fast] != val) arr[slow++] = arr[fast];
    }
    return slow;
}

int main() {
    vector<int> arr = {3, 2, 2, 3, 4, 3, 5};
    int val = 3;
    int len = removeElement(arr, val);
    cout << "New length: " << len << ", Remaining: ";
    for (int i = 0; i < len; i++) cout << arr[i] << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static int removeElement(int[] arr, int val) {
        int slow = 0;
        for (int fast = 0; fast < arr.length; fast++) {
            if (arr[fast] != val) arr[slow++] = arr[fast];
        }
        return slow;
    }

    public static void main(String[] args) {
        int[] arr = {3, 2, 2, 3, 4, 3, 5};
        int val = 3;
        int len = removeElement(arr, val);
        System.out.println("New length: " + len + ", Remaining: " + Arrays.toString(Arrays.copyOf(arr, len)));
    }
}`,
          python: `def remove_element(arr: list[int], val: int) -> int:
    slow = 0
    for fast in range(len(arr)):
        if arr[fast] != val:
            arr[slow] = arr[fast]
            slow += 1
    return slow


if __name__ == "__main__":
    arr = [3, 2, 2, 3, 4, 3, 5]
    val = 3
    length = remove_element(arr, val)
    print(f"New length: {length}, Remaining:", arr[:length])`
        }
      },
      {
        id: 'tp-15',
        title: 'Check if a linked list has a cycle using fast/slow pointers.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          "Using Floyd's cycle-finding algorithm, move slow by one step and fast by two steps per iteration. If a cycle exists, fast eventually laps slow and the two pointers meet; otherwise fast reaches null.",
        sampleInput: 'list = 3 -> 2 -> 0 -> -4 (tail -> node 2), then break cycle (tail -> null)',
        sampleOutput: 'Has cycle (cyclic list): true, Has cycle (acyclic list): false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int x) : val(x), next(nullptr) {}
};

bool hasCycle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}

int main() {
    ListNode* n1 = new ListNode(3);
    ListNode* n2 = new ListNode(2);
    ListNode* n3 = new ListNode(0);
    ListNode* n4 = new ListNode(-4);
    n1->next = n2;
    n2->next = n3;
    n3->next = n4;
    n4->next = n2; // create cycle

    cout << "Has cycle (cyclic list): " << (hasCycle(n1) ? "true" : "false") << endl;

    n4->next = nullptr; // break cycle
    cout << "Has cycle (acyclic list): " << (hasCycle(n1) ? "true" : "false") << endl;

    delete n1; delete n2; delete n3; delete n4;
    return 0;
}`,
          java: `public class Main {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    public static boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        ListNode n1 = new ListNode(3);
        ListNode n2 = new ListNode(2);
        ListNode n3 = new ListNode(0);
        ListNode n4 = new ListNode(-4);
        n1.next = n2;
        n2.next = n3;
        n3.next = n4;
        n4.next = n2; // create cycle

        System.out.println("Has cycle (cyclic list): " + hasCycle(n1));

        n4.next = null; // break cycle
        System.out.println("Has cycle (acyclic list): " + hasCycle(n1));
    }
}`,
          python: `from __future__ import annotations


class ListNode:
    def __init__(self, val: int = 0, next: ListNode | None = None) -> None:
        self.val = val
        self.next = next


def has_cycle(head: ListNode | None) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False


if __name__ == "__main__":
    n1 = ListNode(3)
    n2 = ListNode(2)
    n3 = ListNode(0)
    n4 = ListNode(-4)
    n1.next, n2.next, n3.next, n4.next = n2, n3, n4, n2  # create cycle
    print("Has cycle (cyclic list):", has_cycle(n1))

    n4.next = None  # break cycle
    print("Has cycle (acyclic list):", has_cycle(n1))`
        }
      }
    ]
  }
];
