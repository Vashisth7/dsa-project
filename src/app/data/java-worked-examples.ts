export type JavaWorkedExampleDifficulty = 'Easy' | 'Medium' | 'Hard';
export type JavaWorkedExampleTopic =
  | 'arrays'
  | 'strings'
  | 'hashing'
  | 'two-pointers'
  | 'sliding-window'
  | 'linked-lists'
  | 'stacks-queues'
  | 'binary-search'
  | 'trees'
  | 'graphs'
  | 'backtracking'
  | 'dynamic-programming';

export const JAVA_WORKED_EXAMPLES: Record<
  JavaWorkedExampleTopic,
  Record<JavaWorkedExampleDifficulty, string>
> = {
  arrays: {
    Easy: `import java.util.HashMap;
import java.util.Map;

public class TwoSum {
    public static void main(String[] args) {
        int[] a = {2, 7, 11, 15};
        int target = 9;
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < a.length; ++i) {
            if (seen.containsKey(target - a[i])) {
                System.out.println(seen.get(target - a[i]) + " " + i);
                return;
            }
            seen.put(a[i], i);
        }
        System.out.println("No pair");
    }
}`, // Stores the Easy arrays example.
    Medium: `class ArraysMediumExample { // Demonstrates Kadane's maximum-subarray algorithm.
  static int maxSubarray(int[] values) { // Returns the greatest non-empty contiguous sum.
    int best = values[0]; // Initializes the best result with a valid element.
    int endingHere = values[0]; // Initializes the best sum ending at the first element.
    for (int i = 1; i < values.length; i++) { // Extends or restarts the running subarray.
      endingHere = Math.max(values[i], endingHere + values[i]); // Keeps the better ending sum.
      best = Math.max(best, endingHere); // Records the best sum seen so far.
    } // Ends the scan.
    return best; // Returns the maximum contiguous sum.
  } // Ends the maximum-subarray method.
  public static void main(String[] args) { // Runs a sample input.
    System.out.println(maxSubarray(new int[] { -2, 1, -3, 4, -1, 2, 1, -5, 4 })); // Prints 6.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium arrays example.
    Hard: `class ArraysHardExample { // Demonstrates trapping rain water with two pointers.
  static int trappedWater(int[] height) { // Returns the total trapped water.
    int left = 0; // Starts at the first bar.
    int right = height.length - 1; // Starts at the last bar.
    int leftMax = 0; // Tracks the tallest bar seen from the left.
    int rightMax = 0; // Tracks the tallest bar seen from the right.
    int water = 0; // Accumulates water above the bars.
    while (left < right) { // Processes bars until the pointers meet.
      if (height[left] <= height[right]) { // The left side has the limiting boundary.
        leftMax = Math.max(leftMax, height[left]); // Updates the left boundary.
        water += leftMax - height[left]; // Adds water above the current left bar.
        left++; // Advances the left pointer.
      } else { // The right side has the limiting boundary.
        rightMax = Math.max(rightMax, height[right]); // Updates the right boundary.
        water += rightMax - height[right]; // Adds water above the current right bar.
        right--; // Moves the right pointer inward.
      } // Ends the boundary choice.
    } // Ends the pointer scan.
    return water; // Returns the collected water units.
  } // Ends the water method.
  public static void main(String[] args) { // Runs a sample input.
    System.out.println(trappedWater(new int[] { 0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1 })); // Prints 6.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard arrays example.
  }, // Ends the arrays examples.
  strings: {
    Easy: `class StringsEasyExample { // Demonstrates a normalized palindrome check.
  static boolean isPalindrome(String text) { // Ignores punctuation and letter case.
    int left = 0; // Starts at the first character.
    int right = text.length() - 1; // Starts at the last character.
    while (left < right) { // Compares characters from both ends.
      while (left < right && !Character.isLetterOrDigit(text.charAt(left))) left++; // Skips left punctuation.
      while (left < right && !Character.isLetterOrDigit(text.charAt(right))) right--; // Skips right punctuation.
      if (Character.toLowerCase(text.charAt(left)) != Character.toLowerCase(text.charAt(right))) return false; // Rejects a mismatch.
      left++; // Advances the left comparison position.
      right--; // Retreats the right comparison position.
    } // Ends the comparison loop.
    return true; // All relevant characters matched.
  } // Ends the palindrome method.
  public static void main(String[] args) { // Runs a sample sentence.
    System.out.println(isPalindrome("A man, a plan, a canal: Panama")); // Prints true.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Easy strings example.
    Medium: `class StringsMediumExample { // Demonstrates a sliding-window unique substring.
  static int longestUniqueSubstring(String text) { // Returns the longest substring without repeats.
    java.util.Map<Character, Integer> lastSeen = new java.util.HashMap<>(); // Stores each character's latest index.
    int start = 0; // Marks the current window's first index.
    int best = 0; // Tracks the longest window length.
    for (int end = 0; end < text.length(); end++) { // Expands the window by one character.
      char current = text.charAt(end); // Reads the new rightmost character.
      if (lastSeen.containsKey(current)) start = Math.max(start, lastSeen.get(current) + 1); // Moves past a duplicate in the window.
      lastSeen.put(current, end); // Updates the latest position.
      best = Math.max(best, end - start + 1); // Records the current window length.
    } // Ends the scan.
    return best; // Returns the maximum length.
  } // Ends the substring method.
  public static void main(String[] args) { // Runs a sample string.
    System.out.println(longestUniqueSubstring("abcabcbb")); // Prints 3.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium strings example.
    Hard: `class StringsHardExample { // Demonstrates a minimum covering substring window.
  static String minWindow(String text, String pattern) { // Returns the shortest substring containing the pattern.
    if (pattern.isEmpty() || text.length() < pattern.length()) return ""; // Handles impossible or empty requests.
    int[] need = new int[Character.MAX_VALUE + 1]; // Counts required UTF-16 characters.
    for (char c : pattern.toCharArray()) need[c]++; // Adds each required character.
    int missing = pattern.length(); // Counts required character instances not yet matched.
    int bestStart = 0; // Stores the best window's start index.
    int bestLength = Integer.MAX_VALUE; // Stores the best window's length.
    int left = 0; // Marks the current window's left edge.
    for (int right = 0; right < text.length(); right++) { // Expands the window to the right.
      char added = text.charAt(right); // Reads the incoming character.
      if (need[added] > 0) missing--; // Satisfies one still-needed character.
      need[added]--; // Records this character in the current window.
      while (missing == 0) { // Shrinks while the window remains valid.
        if (right - left + 1 < bestLength) { // Tests whether this window is shorter.
          bestStart = left; // Saves the new best start.
          bestLength = right - left + 1; // Saves the new best length.
        } // Ends the best-window update.
        char removed = text.charAt(left++); // Removes the leftmost character.
        need[removed]++; // Restores its outstanding requirement count.
        if (need[removed] > 0) missing++; // Marks the window invalid if a required character was lost.
      } // Ends the shrinking loop.
    } // Ends the text scan.
    return bestLength == Integer.MAX_VALUE ? "" : text.substring(bestStart, bestStart + bestLength); // Returns the best window or no match.
  } // Ends the minimum-window method.
  public static void main(String[] args) { // Runs a sample input.
    System.out.println(minWindow("ADOBECODEBANC", "ABC")); // Prints BANC.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard strings example.
  }, // Ends the strings examples.
  hashing: {
    Easy: `class HashingEasyExample { // Demonstrates duplicate detection with a set.
  static boolean containsDuplicate(int[] values) { // Reports whether any value appears twice.
    java.util.Set<Integer> seen = new java.util.HashSet<>(); // Stores values already visited.
    for (int value : values) { // Examines each value.
      if (!seen.add(value)) return true; // A failed insertion means the value already existed.
    } // Ends the scan.
    return false; // No repeated value was found.
  } // Ends the duplicate-check method.
  public static void main(String[] args) { // Runs a sample input.
    System.out.println(containsDuplicate(new int[] { 1, 2, 3, 1 })); // Prints true.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Easy hashing example.
    Medium: `class HashingMediumExample { // Demonstrates grouping words by sorted-letter signatures.
  static java.util.List<java.util.List<String>> groupAnagrams(String[] words) { // Returns groups of anagrams.
    java.util.Map<String, java.util.List<String>> groups = new java.util.HashMap<>(); // Maps each signature to its words.
    for (String word : words) { // Processes each input word.
      char[] letters = word.toCharArray(); // Copies the word into sortable characters.
      java.util.Arrays.sort(letters); // Makes anagram letters share the same signature.
      String key = new String(letters); // Builds the canonical signature.
      groups.computeIfAbsent(key, ignored -> new java.util.ArrayList<>()).add(word); // Adds the word to its group.
    } // Ends the grouping loop.
    return new java.util.ArrayList<>(groups.values()); // Returns the grouped words.
  } // Ends the grouping method.
  public static void main(String[] args) { // Runs a sample set of words.
    System.out.println(groupAnagrams(new String[] { "eat", "tea", "tan", "ate", "nat", "bat" })); // Prints three anagram groups.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium hashing example.
    Hard: `class HashingHardExample { // Demonstrates prefix-sum counting for subarray totals.
  static int countSubarrays(int[] values, int target) { // Counts contiguous subarrays whose sum equals target.
    java.util.Map<Integer, Integer> prefixCounts = new java.util.HashMap<>(); // Counts earlier prefix sums.
    prefixCounts.put(0, 1); // Provides the empty prefix.
    int prefix = 0; // Tracks the current prefix sum.
    int count = 0; // Accumulates matching subarrays.
    for (int value : values) { // Extends each prefix by one element.
      prefix += value; // Updates the running sum.
      count += prefixCounts.getOrDefault(prefix - target, 0); // Adds earlier prefixes that produce the target.
      prefixCounts.put(prefix, prefixCounts.getOrDefault(prefix, 0) + 1); // Records this prefix for later elements.
    } // Ends the scan.
    return count; // Returns the number of matching subarrays.
  } // Ends the count method.
  public static void main(String[] args) { // Runs a sample input.
    System.out.println(countSubarrays(new int[] { 1, 1, 1 }, 2)); // Prints 2.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard hashing example.
  }, // Ends the hashing examples.
  'two-pointers': {
    Easy: `class TwoPointersEasyExample { // Demonstrates in-place duplicate removal from a sorted array.
  static int removeDuplicates(int[] values) { // Returns the count of unique prefix values.
    if (values.length == 0) return 0; // Handles an empty array.
    int write = 1; // Marks the next unique value's destination.
    for (int read = 1; read < values.length; read++) { // Scans the remaining sorted values.
      if (values[read] != values[write - 1]) values[write++] = values[read]; // Copies a new value into the unique prefix.
    } // Ends the scan.
    return write; // Returns the unique prefix length.
  } // Ends the compaction method.
  public static void main(String[] args) { // Runs a sample sorted array.
    int[] values = { 1, 1, 2, 2, 3 }; // Creates a sorted input.
    int length = removeDuplicates(values); // Compacts its unique values.
    System.out.println(java.util.Arrays.toString(java.util.Arrays.copyOf(values, length))); // Prints [1, 2, 3].
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Easy two-pointers example.
    Medium: `class TwoPointersMediumExample { // Demonstrates the sorted two-pointer 3Sum technique.
  static java.util.List<java.util.List<Integer>> threeSum(int[] values) { // Returns unique triples summing to zero.
    java.util.Arrays.sort(values); // Sorts values to enable inward-moving pointers.
    java.util.List<java.util.List<Integer>> result = new java.util.ArrayList<>(); // Stores the matching triples.
    for (int i = 0; i < values.length - 2; i++) { // Chooses the first value of each triple.
      if (i > 0 && values[i] == values[i - 1]) continue; // Skips duplicate first values.
      int left = i + 1; // Starts the second-value pointer.
      int right = values.length - 1; // Starts the third-value pointer.
      while (left < right) { // Searches pairs for the needed remainder.
        int sum = values[i] + values[left] + values[right]; // Computes the current triple sum.
        if (sum == 0) { // Handles a matching triple.
          result.add(java.util.Arrays.asList(values[i], values[left], values[right])); // Saves the triple.
          left++; // Moves to the next second-value candidate.
          right--; // Moves to the next third-value candidate.
          while (left < right && values[left] == values[left - 1]) left++; // Skips duplicate second values.
          while (left < right && values[right] == values[right + 1]) right--; // Skips duplicate third values.
        } else if (sum < 0) { // The current sum needs to increase.
          left++; // Advances the smaller value.
        } else { // The current sum needs to decrease.
          right--; // Decreases the larger value.
        } // Ends the sum decision.
      } // Ends the pair search.
    } // Ends the first-value loop.
    return result; // Returns all unique triples.
  } // Ends the three-sum method.
  public static void main(String[] args) { // Runs a sample array.
    System.out.println(threeSum(new int[] { -1, 0, 1, 2, -1, -4 })); // Prints [-1, -1, 2] and [-1, 0, 1].
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium two-pointers example.
    Hard: `class TwoPointersHardExample { // Demonstrates maximum area between two vertical lines.
  static int maxArea(int[] height) { // Returns the largest container area.
    int left = 0; // Starts at the first line.
    int right = height.length - 1; // Starts at the last line.
    int best = 0; // Tracks the greatest area.
    while (left < right) { // Evaluates containers until the lines meet.
      best = Math.max(best, Math.min(height[left], height[right]) * (right - left)); // Measures the current container.
      if (height[left] < height[right]) left++; // Moves the limiting left line inward.
      else right--; // Moves the limiting right line inward.
    } // Ends the two-pointer scan.
    return best; // Returns the maximum area.
  } // Ends the area method.
  public static void main(String[] args) { // Runs a sample height array.
    System.out.println(maxArea(new int[] { 1, 8, 6, 2, 5, 4, 8, 3, 7 })); // Prints 49.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard two-pointers example.
  }, // Ends the two-pointers examples.
  'sliding-window': {
    Easy: `class SlidingWindowEasyExample { // Demonstrates a fixed-size sliding average.
  static double maximumAverage(int[] values, int windowSize) { // Returns the largest average of a fixed-size window.
    long sum = 0; // Holds the current window sum without intermediate overflow.
    for (int i = 0; i < windowSize; i++) sum += values[i]; // Builds the first window.
    long best = sum; // Initializes the best sum with the first window.
    for (int right = windowSize; right < values.length; right++) { // Slides each remaining window into place.
      sum += values[right] - values[right - windowSize]; // Adds the new value and removes the outgoing value.
      best = Math.max(best, sum); // Records the greatest window sum.
    } // Ends the sliding loop.
    return (double) best / windowSize; // Converts the greatest sum to an average.
  } // Ends the average method.
  public static void main(String[] args) { // Runs a sample input.
    System.out.println(maximumAverage(new int[] { 1, 12, -5, -6, 50, 3 }, 4)); // Prints 12.75.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Easy sliding-window example.
    Medium: `class SlidingWindowMediumExample { // Demonstrates a window with bounded character replacements.
  static int characterReplacement(String text, int replacements) { // Returns the longest uniformizable substring length.
    int[] counts = new int[26]; // Counts uppercase English letters in the current window.
    int left = 0; // Marks the window's left edge.
    int maxFrequency = 0; // Tracks the most frequent letter seen in a window.
    int best = 0; // Tracks the longest valid window.
    for (int right = 0; right < text.length(); right++) { // Expands the window one character at a time.
      int index = text.charAt(right) - 'A'; // Converts the new letter to an array index.
      counts[index]++; // Adds the new letter to the window.
      maxFrequency = Math.max(maxFrequency, counts[index]); // Updates the most frequent count.
      while (right - left + 1 - maxFrequency > replacements) { // Shrinks when too many changes are required.
        counts[text.charAt(left) - 'A']--; // Removes the leftmost letter from its count.
        left++; // Advances the window's left edge.
      } // Ends the shrinking loop.
      best = Math.max(best, right - left + 1); // Records the valid window length.
    } // Ends the scan.
    return best; // Returns the longest valid substring length.
  } // Ends the replacement method.
  public static void main(String[] args) { // Runs a sample string.
    System.out.println(characterReplacement("AABABBA", 1)); // Prints 4.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium sliding-window example.
    Hard: `class SlidingWindowHardExample { // Demonstrates a monotonic deque for window maxima.
  static int[] maximums(int[] values, int windowSize) { // Returns the maximum of each fixed-size window.
    if (windowSize <= 0 || windowSize > values.length) return new int[0]; // Rejects an invalid window size.
    int[] result = new int[values.length - windowSize + 1]; // Allocates one result per complete window.
    java.util.Deque<Integer> deque = new java.util.ArrayDeque<>(); // Stores indices in decreasing value order.
    for (int i = 0; i < values.length; i++) { // Adds each input index once.
      while (!deque.isEmpty() && deque.peekFirst() <= i - windowSize) deque.removeFirst(); // Removes indices outside the window.
      while (!deque.isEmpty() && values[deque.peekLast()] <= values[i]) deque.removeLast(); // Removes dominated smaller values.
      deque.addLast(i); // Appends the new candidate index.
      if (i >= windowSize - 1) result[i - windowSize + 1] = values[deque.peekFirst()]; // Saves the window maximum.
    } // Ends the scan.
    return result; // Returns all window maxima.
  } // Ends the maximum method.
  public static void main(String[] args) { // Runs a sample array.
    System.out.println(java.util.Arrays.toString(maximums(new int[] { 1, 3, -1, -3, 5, 3, 6, 7 }, 3))); // Prints [3, 3, 5, 5, 6, 7].
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard sliding-window example.
  }, // Ends the sliding-window examples.
  'linked-lists': {
    Easy: `class LinkedListsEasyExample { // Demonstrates iterative linked-list reversal.
  static class Node { // Defines a singly linked-list node.
    int value; // Stores this node's value.
    Node next; // Points to the next node.
    Node(int value) { this.value = value; } // Creates a node with no successor.
  } // Ends the node definition.
  static Node reverse(Node head) { // Returns the list with its links reversed.
    Node previous = null; // Starts with no preceding node.
    Node current = head; // Begins at the original head.
    while (current != null) { // Visits every node once.
      Node next = current.next; // Saves the next node before changing the link.
      current.next = previous; // Reverses the current node's link.
      previous = current; // Advances the previous pointer.
      current = next; // Advances to the saved next node.
    } // Ends the traversal.
    return previous; // Returns the new head.
  } // Ends the reversal method.
  static void print(Node head) { // Prints node values in order.
    for (Node node = head; node != null; node = node.next) System.out.print(node.value + (node.next == null ? "\\n" : " -> ")); // Writes the current list.
  } // Ends the print method.
  public static void main(String[] args) { // Builds and reverses a sample list.
    Node head = new Node(1); // Creates the first node.
    head.next = new Node(2); // Appends the second node.
    head.next.next = new Node(3); // Appends the third node.
    print(reverse(head)); // Prints 3 -> 2 -> 1.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Easy linked-lists example.
    Medium: `class LinkedListsMediumExample { // Demonstrates removal from the end with two pointers.
  static class Node { // Defines a singly linked-list node.
    int value; // Stores this node's value.
    Node next; // Points to the next node.
    Node(int value) { this.value = value; } // Creates a node with no successor.
  } // Ends the node definition.
  static Node removeNthFromEnd(Node head, int n) { // Removes the nth node from the end when n is valid.
    if (n <= 0) return head; // Leaves the list unchanged for an invalid position.
    Node dummy = new Node(0); // Provides a predecessor for the original head.
    dummy.next = head; // Connects the dummy node to the list.
    Node fast = dummy; // Starts the lead pointer before the first node.
    for (int i = 0; i < n; i++) { // Moves the lead pointer n places.
      if (fast.next == null) return head; // Leaves the list unchanged if n exceeds its length.
      fast = fast.next; // Advances the lead pointer.
    } // Ends the lead-pointer advance.
    Node slow = dummy; // Starts the trailing pointer at the dummy.
    while (fast.next != null) { // Moves both pointers until the lead reaches the end.
      fast = fast.next; // Advances the lead pointer.
      slow = slow.next; // Advances the trailing pointer.
    } // Ends the synchronized traversal.
    slow.next = slow.next.next; // Removes the target node from the chain.
    return dummy.next; // Returns the possibly updated head.
  } // Ends the removal method.
  static void print(Node head) { // Prints node values in order.
    for (Node node = head; node != null; node = node.next) System.out.print(node.value + (node.next == null ? "\\n" : " -> ")); // Writes the current list.
  } // Ends the print method.
  public static void main(String[] args) { // Builds a sample list and removes its second-last node.
    Node head = new Node(1); // Creates the first node.
    head.next = new Node(2); // Appends the second node.
    head.next.next = new Node(3); // Appends the third node.
    head.next.next.next = new Node(4); // Appends the fourth node.
    print(removeNthFromEnd(head, 2)); // Prints 1 -> 2 -> 4.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium linked-lists example.
    Hard: `class LinkedListsHardExample { // Demonstrates reversing nodes in complete groups.
  static class Node { // Defines a singly linked-list node.
    int value; // Stores this node's value.
    Node next; // Points to the next node.
    Node(int value) { this.value = value; } // Creates a node with no successor.
  } // Ends the node definition.
  static Node reverseKGroup(Node head, int k) { // Reverses each complete group of k nodes.
    if (k <= 1 || head == null) return head; // Leaves trivial cases unchanged.
    Node dummy = new Node(0); // Provides a stable predecessor for the first group.
    dummy.next = head; // Connects the dummy node to the input list.
    Node groupPrevious = dummy; // Marks the node immediately before each group.
    while (true) { // Processes groups until fewer than k nodes remain.
      Node kth = groupPrevious; // Begins locating the group's final node.
      for (int i = 0; i < k && kth != null; i++) kth = kth.next; // Advances to the kth node when available.
      if (kth == null) break; // Leaves an incomplete final group unchanged.
      Node groupNext = kth.next; // Saves the first node after the group.
      Node previous = groupNext; // Makes the reversed tail point to the following group.
      Node current = groupPrevious.next; // Starts reversing at the group head.
      while (current != groupNext) { // Reverses exactly the current group.
        Node next = current.next; // Saves the next node before changing its link.
        current.next = previous; // Reverses the current link.
        previous = current; // Advances the previous pointer.
        current = next; // Advances to the saved next node.
      } // Ends this group's reversal.
      Node oldHead = groupPrevious.next; // Saves the old head, now the group's tail.
      groupPrevious.next = kth; // Connects the previous section to the new group head.
      groupPrevious = oldHead; // Starts the next group after this group's tail.
    } // Ends the group loop.
    return dummy.next; // Returns the new list head.
  } // Ends the group-reversal method.
  static void print(Node head) { // Prints node values in order.
    for (Node node = head; node != null; node = node.next) System.out.print(node.value + (node.next == null ? "\\n" : " -> ")); // Writes the current list.
  } // Ends the print method.
  public static void main(String[] args) { // Builds a sample list and reverses pairs.
    Node head = new Node(1); // Creates the first node.
    head.next = new Node(2); // Appends the second node.
    head.next.next = new Node(3); // Appends the third node.
    head.next.next.next = new Node(4); // Appends the fourth node.
    print(reverseKGroup(head, 2)); // Prints 2 -> 1 -> 4 -> 3.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard linked-lists example.
  }, // Ends the linked-lists examples.
  'stacks-queues': {
    Easy: `class StacksQueuesEasyExample { // Demonstrates matching-bracket validation with a stack.
  static boolean isValid(String text) { // Reports whether all brackets are correctly nested.
    java.util.Deque<Character> stack = new java.util.ArrayDeque<>(); // Stores opening brackets awaiting matches.
    for (char current : text.toCharArray()) { // Examines each bracket character.
      if (current == '(' || current == '[' || current == '{') stack.push(current); // Saves an opening bracket.
      else { // Handles a closing bracket.
        if (stack.isEmpty()) return false; // Rejects a closing bracket without a partner.
        char open = stack.pop(); // Removes the most recent opening bracket.
        if ((current == ')' && open != '(') || (current == ']' && open != '[') || (current == '}' && open != '{')) return false; // Rejects mismatched bracket types.
      } // Ends the opening-or-closing decision.
    } // Ends the scan.
    return stack.isEmpty(); // Valid input has no unmatched opening brackets.
  } // Ends the validation method.
  public static void main(String[] args) { // Runs a nested-bracket example.
    System.out.println(isValid("({[]})")); // Prints true.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Easy stacks-queues example.
    Medium: `class StacksQueuesMediumExample { // Demonstrates next-warmer-day distances with a monotonic stack.
  static int[] dailyTemperatures(int[] temperatures) { // Returns days to wait for a warmer temperature.
    int[] wait = new int[temperatures.length]; // Defaults each unresolved day to zero.
    java.util.Deque<Integer> stack = new java.util.ArrayDeque<>(); // Stores unresolved day indices in decreasing temperatures.
    for (int day = 0; day < temperatures.length; day++) { // Visits each day from left to right.
      while (!stack.isEmpty() && temperatures[day] > temperatures[stack.peek()]) { // Resolves earlier colder days.
        int previousDay = stack.pop(); // Removes the day receiving its answer.
        wait[previousDay] = day - previousDay; // Records the number of days until warmer weather.
      } // Ends the resolution loop.
      stack.push(day); // Keeps this day unresolved until a warmer one appears.
    } // Ends the scan.
    return wait; // Returns all wait durations.
  } // Ends the temperature method.
  public static void main(String[] args) { // Runs a sample temperature series.
    System.out.println(java.util.Arrays.toString(dailyTemperatures(new int[] { 73, 74, 75, 71, 69, 72, 76, 73 }))); // Prints [1, 1, 4, 2, 1, 1, 0, 0].
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium stacks-queues example.
    Hard: `class StacksQueuesHardExample { // Demonstrates a monotonic stack for histogram areas.
  static int largestRectangle(int[] heights) { // Returns the greatest rectangle area in a histogram.
    java.util.Deque<Integer> stack = new java.util.ArrayDeque<>(); // Stores indices of increasing bar heights.
    int best = 0; // Tracks the largest rectangle found.
    for (int i = 0; i <= heights.length; i++) { // Adds a sentinel position to flush the stack.
      int currentHeight = i == heights.length ? 0 : heights[i]; // Uses zero at the sentinel boundary.
      while (!stack.isEmpty() && heights[stack.peek()] > currentHeight) { // Finalizes bars taller than the current boundary.
        int height = heights[stack.pop()]; // Uses the popped bar as the rectangle's height.
        int leftBoundary = stack.isEmpty() ? -1 : stack.peek(); // Finds the nearest shorter bar on the left.
        int width = i - leftBoundary - 1; // Measures the widest span for this height.
        best = Math.max(best, height * width); // Records the resulting rectangle area.
      } // Ends the taller-bar loop.
      stack.push(i); // Adds the current index as a future boundary.
    } // Ends the histogram scan.
    return best; // Returns the maximum area.
  } // Ends the rectangle method.
  public static void main(String[] args) { // Runs a sample histogram.
    System.out.println(largestRectangle(new int[] { 2, 1, 5, 6, 2, 3 })); // Prints 10.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard stacks-queues example.
  }, // Ends the stacks-queues examples.
  'binary-search': {
    Easy: `class BinarySearchEasyExample { // Demonstrates standard binary search.
  static int search(int[] sorted, int target) { // Returns the target index or -1 when absent.
    int left = 0; // Starts at the first candidate index.
    int right = sorted.length - 1; // Starts at the last candidate index.
    while (left <= right) { // Searches while the candidate range is nonempty.
      int middle = left + (right - left) / 2; // Computes an overflow-safe midpoint.
      if (sorted[middle] == target) return middle; // Returns the matching index.
      if (sorted[middle] < target) left = middle + 1; // Discards the lower half.
      else right = middle - 1; // Discards the upper half.
    } // Ends the search loop.
    return -1; // Reports that the target was not found.
  } // Ends the search method.
  public static void main(String[] args) { // Runs a sample sorted array.
    System.out.println(search(new int[] { -1, 0, 3, 5, 9, 12 }, 9)); // Prints 4.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Easy binary-search example.
    Medium: `class BinarySearchMediumExample { // Demonstrates search in a rotated sorted array.
  static int searchRotated(int[] values, int target) { // Returns the target index or -1 when absent.
    int left = 0; // Starts at the first candidate index.
    int right = values.length - 1; // Starts at the last candidate index.
    while (left <= right) { // Searches while candidates remain.
      int middle = left + (right - left) / 2; // Computes an overflow-safe midpoint.
      if (values[middle] == target) return middle; // Returns the matching index.
      if (values[left] <= values[middle]) { // Detects a sorted left half.
        if (values[left] <= target && target < values[middle]) right = middle - 1; // Keeps the target-containing left range.
        else left = middle + 1; // Searches the other half.
      } else { // The right half is sorted.
        if (values[middle] < target && target <= values[right]) left = middle + 1; // Keeps the target-containing right range.
        else right = middle - 1; // Searches the other half.
      } // Ends the sorted-half choice.
    } // Ends the search loop.
    return -1; // Reports that the target was not found.
  } // Ends the rotated-search method.
  public static void main(String[] args) { // Runs a rotated-array example.
    System.out.println(searchRotated(new int[] { 4, 5, 6, 7, 0, 1, 2 }, 0)); // Prints 4.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium binary-search example.
    Hard: `class BinarySearchHardExample { // Demonstrates binary search over feasible eating speeds.
  static int minimumEatingSpeed(int[] piles, int hours) { // Returns the smallest speed that finishes all piles in time.
    int left = 1; // Sets the smallest possible speed.
    int right = 0; // Will hold the largest pile size.
    for (int pile : piles) right = Math.max(right, pile); // Establishes a speed that always finishes.
    while (left < right) { // Narrows the feasible speed range.
      int speed = left + (right - left) / 2; // Tests the midpoint speed.
      long requiredHours = 0; // Accumulates time without overflow.
      for (int pile : piles) requiredHours += (pile + (long) speed - 1) / speed; // Adds ceiling(pile / speed) hours.
      if (requiredHours <= hours) right = speed; // Keeps this feasible speed and smaller candidates.
      else left = speed + 1; // Raises the minimum speed after an infeasible test.
    } // Ends the binary search.
    return left; // Returns the smallest feasible speed.
  } // Ends the speed method.
  public static void main(String[] args) { // Runs a sample pile schedule.
    System.out.println(minimumEatingSpeed(new int[] { 3, 6, 7, 11 }, 8)); // Prints 4.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard binary-search example.
  }, // Ends the binary-search examples.
  trees: {
    Easy: `class TreesEasyExample { // Demonstrates recursive maximum binary-tree depth.
  static class Node { // Defines a binary-tree node.
    int value; // Stores this node's value.
    Node left; // Points to the left child.
    Node right; // Points to the right child.
    Node(int value) { this.value = value; } // Creates a node with no children.
  } // Ends the node definition.
  static int maxDepth(Node root) { // Returns the number of nodes on the longest root-to-leaf path.
    if (root == null) return 0; // Defines the depth of an empty tree.
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right)); // Adds this node to the deeper subtree.
  } // Ends the depth method.
  public static void main(String[] args) { // Builds a sample binary tree.
    Node root = new Node(3); // Creates the root.
    root.left = new Node(9); // Adds the left child.
    root.right = new Node(20); // Adds the right child.
    root.right.left = new Node(15); // Adds the right child's left child.
    root.right.right = new Node(7); // Adds the right child's right child.
    System.out.println(maxDepth(root)); // Prints 3.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Easy trees example.
    Medium: `class TreesMediumExample { // Demonstrates strict binary-search-tree validation.
  static class Node { // Defines a binary-tree node.
    int value; // Stores this node's value.
    Node left; // Points to the left child.
    Node right; // Points to the right child.
    Node(int value) { this.value = value; } // Creates a node with no children.
  } // Ends the node definition.
  static boolean isValidBst(Node root) { // Checks every node against its full ancestor bounds.
    return isWithin(root, Long.MIN_VALUE, Long.MAX_VALUE); // Starts with the full integer range.
  } // Ends the public validation method.
  static boolean isWithin(Node node, long lower, long upper) { // Validates a subtree inside exclusive bounds.
    if (node == null) return true; // An empty subtree satisfies all bounds.
    if (node.value <= lower || node.value >= upper) return false; // Rejects values outside strict bounds.
    return isWithin(node.left, lower, node.value) && isWithin(node.right, node.value, upper); // Validates both child ranges.
  } // Ends the bounded validation method.
  public static void main(String[] args) { // Builds a valid sample search tree.
    Node root = new Node(2); // Creates the root.
    root.left = new Node(1); // Adds a smaller left child.
    root.right = new Node(3); // Adds a larger right child.
    System.out.println(isValidBst(root)); // Prints true.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium trees example.
    Hard: `class TreesHardExample { // Demonstrates lowest common ancestor in a binary tree.
  static class Node { // Defines a binary-tree node.
    int value; // Stores this node's value.
    Node left; // Points to the left child.
    Node right; // Points to the right child.
    Node(int value) { this.value = value; } // Creates a node with no children.
  } // Ends the node definition.
  static Node lowestCommonAncestor(Node root, Node first, Node second) { // Returns the lowest node containing both targets below it.
    if (root == null || root == first || root == second) return root; // Returns empty or a target subtree immediately.
    Node left = lowestCommonAncestor(root.left, first, second); // Searches the left subtree.
    Node right = lowestCommonAncestor(root.right, first, second); // Searches the right subtree.
    if (left != null && right != null) return root; // Targets in separate branches meet at this node.
    return left != null ? left : right; // Propagates the branch containing a target.
  } // Ends the ancestor method.
  public static void main(String[] args) { // Builds a sample binary tree.
    Node root = new Node(3); // Creates the root.
    root.left = new Node(5); // Adds the left subtree root.
    root.right = new Node(1); // Adds the right subtree root.
    root.left.left = new Node(6); // Adds a target descendant.
    root.left.right = new Node(2); // Adds the second target's parent.
    Node first = root.left; // Selects node 5 as a target.
    Node second = root.left.right; // Selects node 2 as another target.
    System.out.println(lowestCommonAncestor(root, first, second).value); // Prints 5.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard trees example.
  }, // Ends the trees examples.
  graphs: {
    Easy: `class GraphsEasyExample { // Demonstrates breadth-first flood fill.
  static int[][] floodFill(int[][] image, int startRow, int startColumn, int color) { // Recolors the connected starting region.
    int original = image[startRow][startColumn]; // Saves the region's original color.
    if (original == color) return image; // Avoids revisiting a region already in the target color.
    java.util.ArrayDeque<int[]> queue = new java.util.ArrayDeque<>(); // Stores cells awaiting exploration.
    queue.add(new int[] { startRow, startColumn }); // Starts the search at the selected cell.
    image[startRow][startColumn] = color; // Marks the starting cell before enqueuing neighbors.
    int[][] directions = { { 1, 0 }, { -1, 0 }, { 0, 1 }, { 0, -1 } }; // Defines four-directional movement.
    while (!queue.isEmpty()) { // Processes every reachable cell.
      int[] cell = queue.remove(); // Takes the next cell.
      for (int[] direction : directions) { // Checks each neighboring direction.
        int row = cell[0] + direction[0]; // Computes the neighbor row.
        int column = cell[1] + direction[1]; // Computes the neighbor column.
        if (row >= 0 && row < image.length && column >= 0 && column < image[0].length && image[row][column] == original) { // Keeps in-bounds cells of the original color.
          image[row][column] = color; // Marks the neighbor so it is not queued twice.
          queue.add(new int[] { row, column }); // Adds the neighbor for exploration.
        } // Ends the neighbor eligibility check.
      } // Ends the direction loop.
    } // Ends the breadth-first search.
    return image; // Returns the recolored image.
  } // Ends the flood-fill method.
  public static void main(String[] args) { // Runs a sample image.
    int[][] result = floodFill(new int[][] { { 1, 1, 1 }, { 1, 1, 0 }, { 1, 0, 1 } }, 1, 1, 2); // Recolors the connected region.
    System.out.println(java.util.Arrays.deepToString(result)); // Prints [[2, 2, 2], [2, 2, 0], [2, 0, 1]].
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Easy graphs example.
    Medium: `class GraphsMediumExample { // Demonstrates counting islands with iterative depth-first search.
  static int countIslands(char[][] grid) { // Counts connected groups of land cells.
    if (grid.length == 0) return 0; // Handles an empty grid.
    int islands = 0; // Accumulates the discovered island count.
    int rows = grid.length; // Stores the grid height.
    int columns = grid[0].length; // Stores the grid width.
    int[][] directions = { { 1, 0 }, { -1, 0 }, { 0, 1 }, { 0, -1 } }; // Defines four-directional movement.
    for (int row = 0; row < rows; row++) { // Visits every grid row.
      for (int column = 0; column < columns; column++) { // Visits every cell in the row.
        if (grid[row][column] != '1') continue; // Skips water and already visited cells.
        islands++; // Starts a new island.
        java.util.ArrayDeque<int[]> stack = new java.util.ArrayDeque<>(); // Stores land cells awaiting exploration.
        stack.push(new int[] { row, column }); // Seeds this island's search.
        grid[row][column] = '0'; // Marks the seed visited.
        while (!stack.isEmpty()) { // Explores the full connected component.
          int[] cell = stack.pop(); // Takes the next land cell.
          for (int[] direction : directions) { // Checks each neighboring direction.
            int nextRow = cell[0] + direction[0]; // Computes the neighbor row.
            int nextColumn = cell[1] + direction[1]; // Computes the neighbor column.
            if (nextRow >= 0 && nextRow < rows && nextColumn >= 0 && nextColumn < columns && grid[nextRow][nextColumn] == '1') { // Selects an in-bounds unvisited land cell.
              grid[nextRow][nextColumn] = '0'; // Marks it visited before pushing.
              stack.push(new int[] { nextRow, nextColumn }); // Adds the neighbor to the search.
            } // Ends the neighbor eligibility check.
          } // Ends the direction loop.
        } // Ends this island's search.
      } // Ends the column loop.
    } // Ends the row loop.
    return islands; // Returns the number of components.
  } // Ends the island-count method.
  public static void main(String[] args) { // Runs a sample island map.
    char[][] grid = { { '1', '1', '0', '0' }, { '1', '0', '0', '1' }, { '0', '0', '1', '1' } }; // Defines land and water.
    System.out.println(countIslands(grid)); // Prints 2.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium graphs example.
    Hard: `class GraphsHardExample { // Demonstrates Dijkstra's shortest-path algorithm.
  static int networkDelay(int[][] edges, int nodeCount, int start) { // Returns the time for all nodes to receive a signal.
    java.util.List<java.util.List<int[]>> graph = new java.util.ArrayList<>(); // Allocates adjacency lists for one-based nodes.
    for (int i = 0; i <= nodeCount; i++) graph.add(new java.util.ArrayList<>()); // Initializes every node's edge list.
    for (int[] edge : edges) graph.get(edge[0]).add(new int[] { edge[1], edge[2] }); // Stores each destination and travel time.
    int[] distance = new int[nodeCount + 1]; // Stores shortest known distances.
    java.util.Arrays.fill(distance, Integer.MAX_VALUE); // Marks every node initially unreachable.
    distance[start] = 0; // Sets the start node's distance to zero.
    java.util.PriorityQueue<int[]> queue = new java.util.PriorityQueue<>(java.util.Comparator.comparingInt(item -> item[1])); // Orders nodes by tentative distance.
    queue.add(new int[] { start, 0 }); // Adds the start node to the frontier.
    while (!queue.isEmpty()) { // Processes nodes by their shortest tentative distance.
      int[] current = queue.remove(); // Removes the closest frontier node.
      int node = current[0]; // Reads the current node identifier.
      int time = current[1]; // Reads its queued distance.
      if (time != distance[node]) continue; // Ignores outdated queue entries.
      for (int[] edge : graph.get(node)) { // Relaxes every outgoing edge.
        int next = edge[0]; // Reads the destination node.
        int candidate = time + edge[1]; // Computes a path through the current node.
        if (candidate < distance[next]) { // Keeps an improved shortest path.
          distance[next] = candidate; // Saves the improved distance.
          queue.add(new int[] { next, candidate }); // Schedules the improved node.
        } // Ends the relaxation check.
      } // Ends the outgoing-edge loop.
    } // Ends Dijkstra's search.
    int longest = 0; // Tracks the latest arrival time.
    for (int node = 1; node <= nodeCount; node++) { // Checks whether every node was reached.
      if (distance[node] == Integer.MAX_VALUE) return -1; // Reports an unreachable node.
      longest = Math.max(longest, distance[node]); // Updates the latest arrival.
    } // Ends the distance scan.
    return longest; // Returns the network delay.
  } // Ends the delay method.
  public static void main(String[] args) { // Runs a sample directed network.
    int[][] edges = { { 2, 1, 1 }, { 2, 3, 1 }, { 3, 4, 1 } }; // Defines directed travel times.
    System.out.println(networkDelay(edges, 4, 2)); // Prints 2.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard graphs example.
  }, // Ends the graphs examples.
  backtracking: {
    Easy: `class BacktrackingEasyExample { // Demonstrates recursive generation of all subsets.
  static java.util.List<java.util.List<Integer>> subsets(int[] values) { // Returns the power set.
    java.util.List<java.util.List<Integer>> result = new java.util.ArrayList<>(); // Stores completed subsets.
    build(values, 0, new java.util.ArrayList<>(), result); // Starts from an empty subset.
    return result; // Returns all generated subsets.
  } // Ends the public subset method.
  static void build(int[] values, int index, java.util.List<Integer> current, java.util.List<java.util.List<Integer>> result) { // Explores include-or-exclude choices.
    if (index == values.length) { // Checks whether every value has been decided.
      result.add(new java.util.ArrayList<>(current)); // Saves a copy of the completed subset.
      return; // Ends this branch.
    } // Ends the completion check.
    build(values, index + 1, current, result); // Explores excluding this value.
    current.add(values[index]); // Chooses to include this value.
    build(values, index + 1, current, result); // Explores the inclusion branch.
    current.remove(current.size() - 1); // Backtracks to the prior subset.
  } // Ends the recursive helper.
  public static void main(String[] args) { // Runs a sample set.
    System.out.println(subsets(new int[] { 1, 2, 3 })); // Prints all eight subsets.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Easy backtracking example.
    Medium: `class BacktrackingMediumExample { // Demonstrates backtracking for unlimited coin combinations.
  static java.util.List<java.util.List<Integer>> combinationSum(int[] candidates, int target) { // Returns unique combinations summing to target.
    java.util.Arrays.sort(candidates); // Sorts values for duplicate skipping and early termination.
    java.util.List<java.util.List<Integer>> result = new java.util.ArrayList<>(); // Stores successful combinations.
    search(candidates, target, 0, new java.util.ArrayList<>(), result); // Begins with no chosen values.
    return result; // Returns all combinations.
  } // Ends the public combination method.
  static void search(int[] values, int remaining, int start, java.util.List<Integer> current, java.util.List<java.util.List<Integer>> result) { // Searches candidates from a chosen index.
    if (remaining == 0) { // Checks whether the current path reaches the target.
      result.add(new java.util.ArrayList<>(current)); // Saves a copy of this combination.
      return; // Ends this successful branch.
    } // Ends the target check.
    for (int i = start; i < values.length && values[i] <= remaining; i++) { // Tries usable values in sorted order.
      if (i > start && values[i] == values[i - 1]) continue; // Avoids duplicate choices at this depth.
      current.add(values[i]); // Chooses the current candidate.
      search(values, remaining - values[i], i, current, result); // Reuses this value for unlimited combinations.
      current.remove(current.size() - 1); // Backtracks before trying the next candidate.
    } // Ends the candidate loop.
  } // Ends the recursive search.
  public static void main(String[] args) { // Runs a sample target.
    System.out.println(combinationSum(new int[] { 2, 3, 6, 7 }, 7)); // Prints [2, 2, 3] and [7].
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium backtracking example.
    Hard: `class BacktrackingHardExample { // Demonstrates the N-Queens constraint search.
  static java.util.List<java.util.List<String>> solveNQueens(int n) { // Returns every valid board arrangement.
    java.util.List<java.util.List<String>> result = new java.util.ArrayList<>(); // Stores completed boards.
    char[][] board = new char[n][n]; // Allocates the board cells.
    for (char[] row : board) java.util.Arrays.fill(row, '.'); // Marks all cells empty.
    boolean[] columns = new boolean[n]; // Tracks occupied columns.
    boolean[] descending = new boolean[2 * n - 1]; // Tracks diagonals indexed by row minus column.
    boolean[] ascending = new boolean[2 * n - 1]; // Tracks diagonals indexed by row plus column.
    placeQueen(0, board, columns, descending, ascending, result); // Begins with the first row.
    return result; // Returns every valid board.
  } // Ends the public solver method.
  static void placeQueen(int row, char[][] board, boolean[] columns, boolean[] descending, boolean[] ascending, java.util.List<java.util.List<String>> result) { // Places one queen per row.
    int n = board.length; // Reads the board size.
    if (row == n) { // Checks whether all rows received a queen.
      java.util.List<String> solution = new java.util.ArrayList<>(); // Creates a printable board.
      for (char[] cells : board) solution.add(new String(cells)); // Copies each row into the solution.
      result.add(solution); // Saves the completed arrangement.
      return; // Ends this successful branch.
    } // Ends the completion check.
    for (int column = 0; column < n; column++) { // Tests each column in this row.
      int down = row - column + n - 1; // Maps the descending diagonal to a nonnegative index.
      int up = row + column; // Maps the ascending diagonal to its index.
      if (columns[column] || descending[down] || ascending[up]) continue; // Skips attacked squares.
      board[row][column] = 'Q'; // Places a queen on this square.
      columns[column] = descending[down] = ascending[up] = true; // Marks its column and diagonals occupied.
      placeQueen(row + 1, board, columns, descending, ascending, result); // Continues with the next row.
      board[row][column] = '.'; // Removes the queen during backtracking.
      columns[column] = descending[down] = ascending[up] = false; // Frees the square's constraints.
    } // Ends the column loop.
  } // Ends the recursive placement method.
  public static void main(String[] args) { // Runs the classic four-queen puzzle.
    System.out.println(solveNQueens(4).size()); // Prints 2.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard backtracking example.
  }, // Ends the backtracking examples.
  'dynamic-programming': {
    Easy: `class DynamicProgrammingEasyExample { // Demonstrates Fibonacci state transitions for stair climbing.
  static long climbStairs(int steps) { // Returns ways to climb using one-step or two-step moves.
    if (steps < 0) return 0; // Defines negative stair counts as unreachable.
    if (steps == 0) return 1; // Counts the single way to remain at the ground.
    long twoBack = 1; // Stores the ways to reach step zero.
    long oneBack = 1; // Stores the ways to reach step one.
    for (int step = 2; step <= steps; step++) { // Builds each step from the prior two.
      long current = oneBack + twoBack; // Adds the one-step and two-step predecessor counts.
      twoBack = oneBack; // Shifts the older state forward.
      oneBack = current; // Stores the newest state.
    } // Ends the state transition loop.
    return oneBack; // Returns the number of ways to reach the final step.
  } // Ends the stair method.
  public static void main(String[] args) { // Runs a sample staircase.
    System.out.println(climbStairs(5)); // Prints 8.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Easy dynamic-programming example.
    Medium: `class DynamicProgrammingMediumExample { // Demonstrates bottom-up minimum coin change.
  static int coinChange(int[] coins, int amount) { // Returns the fewest coins needed or -1 if impossible.
    int[] minimum = new int[amount + 1]; // Stores best counts for every amount.
    java.util.Arrays.fill(minimum, amount + 1); // Uses an unreachable sentinel larger than any useful count.
    minimum[0] = 0; // Requires no coins to make zero.
    for (int coin : coins) { // Considers each available denomination.
      for (int value = coin; value <= amount; value++) { // Builds amounts that can use this coin.
        minimum[value] = Math.min(minimum[value], minimum[value - coin] + 1); // Extends the best smaller amount by one coin.
      } // Ends the amount loop.
    } // Ends the denomination loop.
    return minimum[amount] > amount ? -1 : minimum[amount]; // Converts the unreachable sentinel into -1.
  } // Ends the coin-change method.
  public static void main(String[] args) { // Runs a sample denomination set.
    System.out.println(coinChange(new int[] { 1, 2, 5 }, 11)); // Prints 3.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Medium dynamic-programming example.
    Hard: `class DynamicProgrammingHardExample { // Demonstrates a space-optimized longest common subsequence.
  static int longestCommonSubsequence(String first, String second) { // Returns the longest shared subsequence length.
    int[] previous = new int[second.length() + 1]; // Stores results for the preceding first-string prefix.
    for (int i = 1; i <= first.length(); i++) { // Extends the first string one character at a time.
      int[] current = new int[second.length() + 1]; // Stores results for this first-string prefix.
      for (int j = 1; j <= second.length(); j++) { // Extends the second string one character at a time.
        if (first.charAt(i - 1) == second.charAt(j - 1)) current[j] = previous[j - 1] + 1; // Extends the diagonal subsequence on a character match.
        else current[j] = Math.max(previous[j], current[j - 1]); // Keeps the better result after dropping one character.
      } // Ends the second-string loop.
      previous = current; // Advances the dynamic-programming row.
    } // Ends the first-string loop.
    return previous[second.length()]; // Returns the full-string LCS length.
  } // Ends the subsequence method.
  public static void main(String[] args) { // Runs a sample pair of strings.
    System.out.println(longestCommonSubsequence("abcde", "ace")); // Prints 3.
  } // Ends the program entry point.
} // Ends the example class.`, // Stores the Hard dynamic-programming example.
  }, // Ends the dynamic-programming examples.
}; // Ends the topic and difficulty catalog.
