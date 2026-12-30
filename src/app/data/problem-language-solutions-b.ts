type Programs = { java: string; python: string };

const solutions: Record<string, Programs> = {
  'stacks-queues-1': {
    java: `public static void main(String[] a) {
String s = "({[]})";
Deque<Character> st = new ArrayDeque<>();
Map<Character, Character> m = Map.of(')', '(', ']', '[', '}', '{');
boolean ok = true;
for (char c : s.toCharArray()) {
if (m.containsKey(c)) { if (st.isEmpty() || st.pop() != m.get(c)) { ok = false; break; } }
else st.push(c);
}
System.out.println(ok && st.isEmpty());
}`,
    python: `s = "({[]})"
stack = []
pairs = {")": "(", "]": "[", "}": "{"}
valid = True
for char in s:
    if char in pairs:
        if not stack or stack.pop() != pairs[char]:
            valid = False
            break
    else:
        stack.append(char)
print(valid and not stack)`,
  },
  'stacks-queues-2': {
    java: `public static void main(String[] a) {
int[] values = {3, 5, 2, 1, 4};
Deque<int[]> st = new ArrayDeque<>();
for (int x : values) st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])});
System.out.println(st.peek()[1]);
}`,
    python: `values = [3, 5, 2, 1, 4]
stack = []
for value in values:
    stack.append((value, min(value, stack[-1][1] if stack else value)))
print(stack[-1][1])`,
  },
  'stacks-queues-3': {
    java: `public static void main(String[] a) {
Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();
for (int x : new int[]{1, 2, 3}) in.push(x);
while (!in.isEmpty()) out.push(in.pop());
System.out.println(out.pop());
}`,
    python: `incoming, outgoing = [], []
incoming.extend([1, 2, 3])
while incoming:
    outgoing.append(incoming.pop())
print(outgoing.pop())`,
  },
  'stacks-queues-4': {
    java: `public static void main(String[] a) {
int[] t = {73, 74, 75, 71, 69, 72, 76, 73}, ans = new int[t.length];
Deque<Integer> st = new ArrayDeque<>();
for (int i = 0; i < t.length; i++) {
while (!st.isEmpty() && t[i] > t[st.peek()]) { int j = st.pop(); ans[j] = i - j; }
st.push(i);
}
System.out.println(Arrays.toString(ans));
}`,
    python: `temps = [73, 74, 75, 71, 69, 72, 76, 73]
answer = [0] * len(temps)
stack = []
for i, temp in enumerate(temps):
    while stack and temp > temps[stack[-1]]:
        j = stack.pop()
        answer[j] = i - j
    stack.append(i)
print(answer)`,
  },
  'stacks-queues-5': {
    java: `public static void main(String[] a) {
int[] nums = {4, 1, 2}, query = {1, 3, 4, 2};
Map<Integer, Integer> next = new HashMap<>();
Deque<Integer> st = new ArrayDeque<>();
for (int x : new int[]{1, 3, 4, 2}) { while (!st.isEmpty() && st.peek() < x) next.put(st.pop(), x); st.push(x); }
System.out.println(Arrays.toString(Arrays.stream(nums).map(x -> next.getOrDefault(x, -1)).toArray()));
}`,
    python: `nums, values = [4, 1, 2], [1, 3, 4, 2]
next_greater, stack = {}, []
for value in values:
    while stack and stack[-1] < value:
        next_greater[stack.pop()] = value
    stack.append(value)
print([next_greater.get(value, -1) for value in nums])`,
  },
  'stacks-queues-6': {
    java: `public static void main(String[] a) {
String[] tokens = {"2", "1", "+", "3", "*"};
Deque<Integer> st = new ArrayDeque<>();
for (String x : tokens) {
if ("+-*/".contains(x)) { int r = st.pop(), l = st.pop(); st.push(x.equals("+") ? l+r : x.equals("-") ? l-r : x.equals("*") ? l*r : l/r); }
else st.push(Integer.parseInt(x));
}
System.out.println(st.pop());
}`,
    python: `tokens = ["2", "1", "+", "3", "*"]
stack = []
for token in tokens:
    if token in "+-*/":
        right, left = stack.pop(), stack.pop()
        stack.append(left + right if token == "+" else left - right if token == "-" else left * right if token == "*" else int(left / right))
    else:
        stack.append(int(token))
print(stack[-1])`,
  },
  'stacks-queues-7': {
    java: `static void gen(int n, int open, int close, String s, List<String> out) {
if (s.length() == 2*n) { out.add(s); return; }
if (open < n) gen(n, open+1, close, s+"(", out);
if (close < open) gen(n, open, close+1, s+")", out);
}
public static void main(String[] a) {
List<String> out = new ArrayList<>(); gen(3, 0, 0, "", out); System.out.println(out);
}`,
    python: `def generate(n, opened=0, closed=0, path="", out=None):
    if out is None:
        out = []
    if len(path) == 2 * n:
        out.append(path)
        return out
    if opened < n:
        generate(n, opened + 1, closed, path + "(", out)
    if closed < opened:
        generate(n, opened, closed + 1, path + ")", out)
    return out
print(generate(3))`,
  },
  'stacks-queues-8': {
    java: `public static void main(String[] a) {
int[] rocks = {5, 10, -5}; Deque<Integer> st = new ArrayDeque<>();
for (int x : rocks) { boolean alive = true; while (alive && x < 0 && !st.isEmpty() && st.peek() > 0) { if (st.peek() < -x) st.pop(); else { if (st.peek() == -x) st.pop(); alive = false; } } if (alive) st.push(x); }
System.out.println(st);
}`,
    python: `asteroids = [5, 10, -5]
stack = []
for rock in asteroids:
    alive = True
    while alive and rock < 0 and stack and stack[-1] > 0:
        if stack[-1] < -rock:
            stack.pop()
        else:
            if stack[-1] == -rock:
                stack.pop()
            alive = False
    if alive:
        stack.append(rock)
print(stack[::-1])`,
  },
  'stacks-queues-9': {
    java: `public static void main(String[] a) {
String s = "3[a2[c]]"; Deque<Integer> counts = new ArrayDeque<>(); Deque<String> parts = new ArrayDeque<>(); String cur = ""; int k = 0;
for (char c : s.toCharArray()) { if (Character.isDigit(c)) k = k*10+c-'0'; else if (c == '[') { counts.push(k); parts.push(cur); k=0; cur=""; } else if (c == ']') cur = parts.pop() + cur.repeat(counts.pop()); else cur += c; }
System.out.println(cur);
}`,
    python: `text = "3[a2[c]]"
counts, prefixes, current, number = [], [], "", 0
for char in text:
    if char.isdigit():
        number = number * 10 + int(char)
    elif char == "[":
        counts.append(number)
        prefixes.append(current)
        current, number = "", 0
    elif char == "]":
        current = prefixes.pop() + current * counts.pop()
    else:
        current += char
print(current)`,
  },
  'stacks-queues-10': {
    java: `public static void main(String[] a) {
int[] h = {2,1,5,6,2,3}, x = new int[h.length+1]; System.arraycopy(h,0,x,0,h.length); Deque<Integer> st = new ArrayDeque<>(); int best=0;
for (int i=0;i<x.length;i++) { while (!st.isEmpty() && x[st.peek()]>x[i]) { int height=x[st.pop()]; int left=st.isEmpty()?0:st.peek()+1; best=Math.max(best,height*(i-left)); } st.push(i); }
System.out.println(best);
}`,
    python: `heights = [2, 1, 5, 6, 2, 3] + [0]
stack, best = [], 0
for i, height in enumerate(heights):
    while stack and heights[stack[-1]] > height:
        h = heights[stack.pop()]
        left = stack[-1] + 1 if stack else 0
        best = max(best, h * (i - left))
    stack.append(i)
print(best)`,
  },
  'stacks-queues-11': {
    java: `public static void main(String[] a) {
int[] n={1,3,-1,-3,5,3,6,7}; int k=3; Deque<Integer> q=new ArrayDeque<>(); List<Integer> out=new ArrayList<>();
for(int i=0;i<n.length;i++){ while(!q.isEmpty()&&q.peekFirst()<=i-k)q.pollFirst(); while(!q.isEmpty()&&n[q.peekLast()]<=n[i])q.pollLast(); q.addLast(i); if(i>=k-1)out.add(n[q.peekFirst()]); }
System.out.println(out);
}`,
    python: `from collections import deque
nums, k = [1, 3, -1, -3, 5, 3, 6, 7], 3
q, answer = deque(), []
for i, value in enumerate(nums):
    while q and q[0] <= i - k:
        q.popleft()
    while q and nums[q[-1]] <= value:
        q.pop()
    q.append(i)
    if i >= k - 1:
        answer.append(nums[q[0]])
print(answer)`,
  },
  'stacks-queues-12': {
    java: `public static void main(String[] a) {
Deque<Integer> q=new ArrayDeque<>(); for(int x:new int[]{1,2,3}){q.add(x); for(int i=1;i<q.size();i++)q.add(q.remove());}
System.out.println(q.remove());
}`,
    python: `from collections import deque
queue = deque()
for value in [1, 2, 3]:
    queue.append(value)
    for _ in range(len(queue) - 1):
        queue.append(queue.popleft())
print(queue.popleft())`,
  },
  'stacks-queues-13': {
    java: `public static void main(String[] a) {
String path="/a/./b/../../c/"; Deque<String> st=new ArrayDeque<>();
for(String p:path.split("/")){if(p.isEmpty()||p.equals("."))continue;if(p.equals("..")){if(!st.isEmpty())st.pop();}else st.push(p);}
List<String> out=new ArrayList<>(st); Collections.reverse(out); System.out.println("/"+String.join("/",out));
}`,
    python: `parts = []
for part in "/a/./b/../../c/".split("/"):
    if part in ("", "."):
        continue
    if part == "..":
        if parts:
            parts.pop()
    else:
        parts.append(part)
print("/" + "/".join(parts))`,
  },
  'stacks-queues-14': {
    java: `public static void main(String[] a) {
String s="1432219"; int k=3; StringBuilder st=new StringBuilder();
for(char c:s.toCharArray()){while(k>0&&st.length()>0&&st.charAt(st.length()-1)>c){st.setLength(st.length()-1);k--;}st.append(c);}
while(k-->0)st.setLength(st.length()-1); String r=st.toString().replaceFirst("^0+",""); System.out.println(r.isEmpty()?"0":r);
}`,
    python: `digits, k = "1432219", 3
stack = []
for digit in digits:
    while k and stack and stack[-1] > digit:
        stack.pop()
        k -= 1
    stack.append(digit)
if k:
    stack = stack[:-k]
print("".join(stack).lstrip("0") or "0")`,
  },
  'stacks-queues-15': {
    java: `public static void main(String[] a) {
int[] prices={100,80,60,70,60,75,85}; Deque<int[]> st=new ArrayDeque<>(); List<Integer> spans=new ArrayList<>();
for(int p:prices){int span=1;while(!st.isEmpty()&&st.peek()[0]<=p)span+=st.pop()[1];st.push(new int[]{p,span});spans.add(span);}
System.out.println(spans);
}`,
    python: `prices = [100, 80, 60, 70, 60, 75, 85]
stack, spans = [], []
for price in prices:
    span = 1
    while stack and stack[-1][0] <= price:
        span += stack.pop()[1]
    stack.append((price, span))
    spans.append(span)
print(spans)`,
  },
  'binary-search-1': {
    java: `public static void main(String[] a) {
int[] n={-1,0,3,5,9,12}; int t=9,l=0,r=n.length-1,ans=-1;
while(l<=r){int m=l+(r-l)/2;if(n[m]==t){ans=m;break;}if(n[m]<t)l=m+1;else r=m-1;}
System.out.println(ans);
}`,
    python: `nums, target = [-1, 0, 3, 5, 9, 12], 9
left, right, answer = 0, len(nums) - 1, -1
while left <= right:
    middle = (left + right) // 2
    if nums[middle] == target:
        answer = middle
        break
    if nums[middle] < target:
        left = middle + 1
    else:
        right = middle - 1
print(answer)`,
  },
  'binary-search-2': {
    java: `public static void main(String[] a) {
int[] n={1,3,5,6};int t=2,l=0,r=n.length;
while(l<r){int m=(l+r)/2;if(n[m]<t)l=m+1;else r=m;}
System.out.println(l);
}`,
    python: `nums, target = [1, 3, 5, 6], 2
left, right = 0, len(nums)
while left < right:
    middle = (left + right) // 2
    if nums[middle] < target:
        left = middle + 1
    else:
        right = middle
print(left)`,
  },
  'binary-search-3': {
    java: `public static void main(String[] a) {
int[] n={5,7,7,8,8,10};int t=8,l=0,r=n.length;
while(l<r){int m=(l+r)/2;if(n[m]<t)l=m+1;else r=m;}int first=l;
l=0;r=n.length;while(l<r){int m=(l+r)/2;if(n[m]<=t)l=m+1;else r=m;}
System.out.println(Arrays.toString(new int[]{first<l?first:-1,first<l?l-1:-1}));
}`,
    python: `from bisect import bisect_left, bisect_right
nums, target = [5, 7, 7, 8, 8, 10], 8
left, right = bisect_left(nums, target), bisect_right(nums, target)
print([left, right - 1] if left < right else [-1, -1])`,
  },
  'binary-search-4': {
    java: `public static void main(String[] a) {
int[] n={4,5,6,7,0,1,2};int t=0,l=0,r=n.length-1,ans=-1;
while(l<=r){int m=(l+r)/2;if(n[m]==t){ans=m;break;}if(n[l]<=n[m]){if(n[l]<=t&&t<n[m])r=m-1;else l=m+1;}else{if(n[m]<t&&t<=n[r])l=m+1;else r=m-1;}}
System.out.println(ans);
}`,
    python: `nums, target = [4, 5, 6, 7, 0, 1, 2], 0
left, right, answer = 0, len(nums) - 1, -1
while left <= right:
    middle = (left + right) // 2
    if nums[middle] == target:
        answer = middle
        break
    if nums[left] <= nums[middle]:
        if nums[left] <= target < nums[middle]:
            right = middle - 1
        else:
            left = middle + 1
    elif nums[middle] < target <= nums[right]:
        left = middle + 1
    else:
        right = middle - 1
print(answer)`,
  },
  'binary-search-5': {
    java: `public static void main(String[] a) {
int[] n={4,5,6,7,0,1,2};int l=0,r=n.length-1;
while(l<r){int m=(l+r)/2;if(n[m]>n[r])l=m+1;else r=m;}
System.out.println(n[l]);
}`,
    python: `nums = [4, 5, 6, 7, 0, 1, 2]
left, right = 0, len(nums) - 1
while left < right:
    middle = (left + right) // 2
    if nums[middle] > nums[right]:
        left = middle + 1
    else:
        right = middle
print(nums[left])`,
  },
  'binary-search-6': {
    java: `public static void main(String[] a) {
int[][] m={{1,3,5},{7,9,11},{13,15,17}};int t=9,l=0,r=9;boolean found=false;
while(l<r){int x=(l+r)/2,v=m[x/3][x%3];if(v==t){found=true;break;}if(v<t)l=x+1;else r=x;}
System.out.println(found || m[l/3][l%3]==t);
}`,
    python: `matrix, target = [[1, 3, 5], [7, 9, 11], [13, 15, 17]], 9
rows, cols = len(matrix), len(matrix[0])
left, right = 0, rows * cols
while left < right:
    middle = (left + right) // 2
    value = matrix[middle // cols][middle % cols]
    if value < target:
        left = middle + 1
    else:
        right = middle
print(left < rows * cols and matrix[left // cols][left % cols] == target)`,
  },
  'binary-search-7': {
    java: `public static void main(String[] a) {
int[] n={1,2,3,1};int l=0,r=n.length-1;
while(l<r){int m=(l+r)/2;if(n[m]<n[m+1])l=m+1;else r=m;}
System.out.println(l);
}`,
    python: `nums = [1, 2, 3, 1]
left, right = 0, len(nums) - 1
while left < right:
    middle = (left + right) // 2
    if nums[middle] < nums[middle + 1]:
        left = middle + 1
    else:
        right = middle
print(left)`,
  },
  'binary-search-8': {
    java: `public static void main(String[] a) {
int x=27,l=0,r=x;
while(l<=r){int m=l+(r-l)/2;if((long)m*m<=x)l=m+1;else r=m-1;}
System.out.println(r);
}`,
    python: `x = 27
left, right = 0, x
while left <= right:
    middle = (left + right) // 2
    if middle * middle <= x:
        left = middle + 1
    else:
        right = middle - 1
print(right)`,
  },
  'binary-search-9': {
    java: `public static void main(String[] a) {
int[] piles={3,6,7,11};int h=8,l=1,r=11;
while(l<r){int m=(l+r)/2;long hours=0;for(int p:piles)hours+=(p+m-1)/m;if(hours<=h)r=m;else l=m+1;}
System.out.println(l);
}`,
    python: `piles, hours = [3, 6, 7, 11], 8
left, right = 1, max(piles)
while left < right:
    speed = (left + right) // 2
    needed = sum((pile + speed - 1) // speed for pile in piles)
    if needed <= hours:
        right = speed
    else:
        left = speed + 1
print(left)`,
  },
  'binary-search-10': {
    java: `public static void main(String[] a) {
int[] w={1,2,3,1,1};int days=4,l=1,r=8;
while(l<r){int c=(l+r)/2,d=1,sum=0;for(int x:w){if(sum+x>c){d++;sum=0;}sum+=x;}if(d<=days)r=c;else l=c+1;}
System.out.println(l);
}`,
    python: `weights, days = [1, 2, 3, 1, 1], 4
left, right = max(weights), sum(weights)
while left < right:
    capacity = (left + right) // 2
    used_days, load = 1, 0
    for weight in weights:
        if load + weight > capacity:
            used_days, load = used_days + 1, 0
        load += weight
    if used_days <= days:
        right = capacity
    else:
        left = capacity + 1
print(left)`,
  },
  'binary-search-11': {
    java: `public static void main(String[] a) {
int[] x={1,3},y={2};if(x.length>y.length){int[] z=x;x=y;y=z;}int m=x.length,n=y.length,l=0,r=m;
while(l<=r){int i=(l+r)/2,j=(m+n+1)/2-i;int al=i==0?Integer.MIN_VALUE:x[i-1],ar=i==m?Integer.MAX_VALUE:x[i],bl=j==0?Integer.MIN_VALUE:y[j-1],br=j==n?Integer.MAX_VALUE:y[j];if(al<=br&&bl<=ar){System.out.println((m+n)%2==1?Math.max(al,bl):(Math.max(al,bl)+Math.min(ar,br))/2.0);return;}if(al>br)r=i-1;else l=i+1;}
}`,
    python: `a, b = [1, 3], [2]
if len(a) > len(b):
    a, b = b, a
left, right, half = 0, len(a), (len(a) + len(b) + 1) // 2
while left <= right:
    i = (left + right) // 2
    j = half - i
    if i < len(a) and b[j - 1] > a[i]:
        left = i + 1
    elif i > 0 and a[i - 1] > b[j]:
        right = i - 1
    else:
        low = max(a[i - 1] if i else float("-inf"), b[j - 1] if j else float("-inf"))
        high = min(a[i] if i < len(a) else float("inf"), b[j] if j < len(b) else float("inf"))
        print(float(low) if (len(a) + len(b)) % 2 else (low + high) / 2)
        break`,
  },
  'binary-search-12': {
    java: `public static void main(String[] a) {
List<Integer> ts=List.of(1,4,7);List<String> vs=List.of("a","b","c");int t=5,l=0,r=ts.size();
while(l<r){int m=(l+r)/2;if(ts.get(m)<=t)l=m+1;else r=m;}
System.out.println(l==0?"":vs.get(l-1));
}`,
    python: `times, values, target = [1, 4, 7], ["a", "b", "c"], 5
left, right = 0, len(times)
while left < right:
    middle = (left + right) // 2
    if times[middle] <= target:
        left = middle + 1
    else:
        right = middle
print(values[left - 1] if left else "")`,
  },
  'binary-search-13': {
    java: `public static void main(String[] a) {
int[] n={2,5,6,0,0,1,2};int t=0,l=0,r=n.length-1;boolean ok=false;
while(l<=r){int m=(l+r)/2;if(n[m]==t){ok=true;break;}if(n[l]==n[m]&&n[m]==n[r]){l++;r--;}else if(n[l]<=n[m]){if(n[l]<=t&&t<n[m])r=m-1;else l=m+1;}else if(n[m]<t&&t<=n[r])l=m+1;else r=m-1;}
System.out.println(ok);
}`,
    python: `nums, target = [2, 5, 6, 0, 0, 1, 2], 0
left, right, found = 0, len(nums) - 1, False
while left <= right:
    middle = (left + right) // 2
    if nums[middle] == target:
        found = True
        break
    if nums[left] == nums[middle] == nums[right]:
        left, right = left + 1, right - 1
    elif nums[left] <= nums[middle]:
        if nums[left] <= target < nums[middle]:
            right = middle - 1
        else:
            left = middle + 1
    elif nums[middle] < target <= nums[right]:
        left = middle + 1
    else:
        right = middle - 1
print(found)`,
  },
  'binary-search-14': {
    java: `public static void main(String[] a) {
int[][] m={{1,5,9},{10,11,13},{12,13,15}};int k=8,l=m[0][0],r=m[2][2];
while(l<r){int mid=l+(r-l)/2,count=0;for(int[] row:m)for(int v:row)if(v<=mid)count++;if(count<k)l=mid+1;else r=mid;}
System.out.println(l);
}`,
    python: `matrix, k = [[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8
left, right = matrix[0][0], matrix[-1][-1]
while left < right:
    middle = (left + right) // 2
    count = sum(value <= middle for row in matrix for value in row)
    if count < k:
        left = middle + 1
    else:
        right = middle
print(left)`,
  },
  'binary-search-15': {
    java: `public static void main(String[] a) {
int[] n={7,2,5,10,8};int k=2,l=10,r=32;
while(l<r){int cap=(l+r)/2,parts=1,sum=0;for(int x:n){if(sum+x>cap){parts++;sum=0;}sum+=x;}if(parts<=k)r=cap;else l=cap+1;}
System.out.println(l);
}`,
    python: `nums, k = [7, 2, 5, 10, 8], 2
left, right = max(nums), sum(nums)
while left < right:
    limit = (left + right) // 2
    parts, total = 1, 0
    for value in nums:
        if total + value > limit:
            parts, total = parts + 1, 0
        total += value
    if parts <= k:
        right = limit
    else:
        left = limit + 1
print(left)`,
  },
  'trees-1': {
    java: `static class N { int v; N l,r; N(int x){v=x;} }
static int depth(N n){return n==null?0:1+Math.max(depth(n.l),depth(n.r));}
public static void main(String[] a){N r=new N(3);r.l=new N(9);r.r=new N(20);r.r.l=new N(15);r.r.r=new N(7);System.out.println(depth(r));}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
def depth(node):
return 0 if node is None else 1 + max(depth(node.left), depth(node.right))
root = Node(3, Node(9), Node(20, Node(15), Node(7)))
print(depth(root))`,
  },
  'trees-2': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
static boolean same(N x,N y){return x==null||y==null?x==y:x.v==y.v&&same(x.l,y.l)&&same(x.r,y.r);}
public static void main(String[] a){N x=new N(1);x.l=new N(2);N y=new N(1);y.l=new N(2);System.out.println(same(x,y));}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
def same(a, b):
return a is b if a is None or b is None else a.value == b.value and same(a.left, b.left) and same(a.right, b.right)
x, y = Node(1, Node(2)), Node(1, Node(2))
print(same(x, y))`,
  },
  'trees-3': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
static void invert(N n){if(n==null)return;N t=n.l;n.l=n.r;n.r=t;invert(n.l);invert(n.r);}
public static void main(String[] a){N r=new N(4);r.l=new N(2);r.r=new N(7);invert(r);System.out.println(r.l.v+","+r.r.v);}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
def invert(node):
if node:
    node.left, node.right = node.right, node.left
    invert(node.left)
    invert(node.right)
root = Node(4, Node(2), Node(7))
invert(root)
print([root.left.value, root.right.value])`,
  },
  'trees-4': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
public static void main(String[] a){N r=new N(3);r.l=new N(9);r.r=new N(20);r.r.l=new N(15);r.r.r=new N(7);Queue<N> q=new ArrayDeque<>();q.add(r);List<List<Integer>> out=new ArrayList<>();while(!q.isEmpty()){int z=q.size();List<Integer> row=new ArrayList<>();while(z-->0){N n=q.remove();row.add(n.v);if(n.l!=null)q.add(n.l);if(n.r!=null)q.add(n.r);}out.add(row);}System.out.println(out);}`,
    python: `from collections import deque
class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
root = Node(3, Node(9), Node(20, Node(15), Node(7)))
queue, levels = deque([root]), []
while queue:
level = []
for _ in range(len(queue)):
    node = queue.popleft()
    level.append(node.value)
    if node.left:
        queue.append(node.left)
    if node.right:
        queue.append(node.right)
levels.append(level)
print(levels)`,
  },
  'trees-5': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
static boolean valid(N n,long low,long high){return n==null||(n.v>low&&n.v<high&&valid(n.l,low,n.v)&&valid(n.r,n.v,high));}
public static void main(String[] a){N r=new N(5);r.l=new N(1);r.r=new N(7);System.out.println(valid(r,Long.MIN_VALUE,Long.MAX_VALUE));}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
def valid(node, low=float("-inf"), high=float("inf")):
return node is None or low < node.value < high and valid(node.left, low, node.value) and valid(node.right, node.value, high)
root = Node(5, Node(1), Node(7))
print(valid(root))`,
  },
  'trees-6': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
public static void main(String[] a){N r=new N(6);r.l=new N(2);r.r=new N(8);int p=2,q=8;while(r.v<p||r.v>q)r=r.v>q?r.l:r.r;System.out.println(r.v);}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
root = Node(6, Node(2), Node(8))
p, q = 2, 8
while root.value < min(p, q) or root.value > max(p, q):
root = root.left if root.value > q else root.right
print(root.value)`,
  },
  'trees-7': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
static N lca(N n,int p,int q){if(n==null||n.v==p||n.v==q)return n;N l=lca(n.l,p,q),r=lca(n.r,p,q);return l==null?r:r==null?l:n;}
public static void main(String[] a){N r=new N(3);r.l=new N(5);r.r=new N(1);r.l.l=new N(6);r.l.r=new N(2);System.out.println(lca(r,5,1).v);}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
def lca(node, p, q):
if node is None or node.value in (p, q):
    return node
left, right = lca(node.left, p, q), lca(node.right, p, q)
return node if left and right else left or right
root = Node(3, Node(5, Node(6), Node(2)), Node(1))
print(lca(root, 5, 1).value)`,
  },
  'trees-8': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
static int height(N n){if(n==null)return 0;int l=height(n.l),r=height(n.r);return l<0||r<0||Math.abs(l-r)>1?-1:1+Math.max(l,r);}
public static void main(String[] a){N r=new N(3);r.l=new N(9);r.r=new N(20);r.r.l=new N(15);r.r.r=new N(7);System.out.println(height(r)>=0);}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
def height(node):
if node is None:
    return 0
left, right = height(node.left), height(node.right)
return -1 if left < 0 or right < 0 or abs(left - right) > 1 else 1 + max(left, right)
root = Node(3, Node(9), Node(20, Node(15), Node(7)))
print(height(root) >= 0)`,
  },
  'trees-9': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
static int best=0;static int h(N n){if(n==null)return 0;int l=h(n.l),r=h(n.r);best=Math.max(best,l+r);return 1+Math.max(l,r);}
public static void main(String[] a){N r=new N(1);r.l=new N(2);r.r=new N(3);r.l.l=new N(4);r.l.r=new N(5);h(r);System.out.println(best);}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
def diameter(root):
best = 0
def height(node):
    nonlocal best
    if node is None:
        return 0
    left, right = height(node.left), height(node.right)
    best = max(best, left + right)
    return 1 + max(left, right)
height(root)
return best
root = Node(1, Node(2, Node(4), Node(5)), Node(3))
print(diameter(root))`,
  },
  'trees-10': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
static boolean has(N n,int sum){if(n==null)return false;if(n.l==null&&n.r==null)return sum==n.v;return has(n.l,sum-n.v)||has(n.r,sum-n.v);}
public static void main(String[] a){N r=new N(5);r.l=new N(4);r.r=new N(8);r.l.l=new N(11);System.out.println(has(r,20));}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
def has_path(node, target):
if node is None:
    return False
if node.left is None and node.right is None:
    return target == node.value
return has_path(node.left, target - node.value) or has_path(node.right, target - node.value)
root = Node(5, Node(4, Node(11)), Node(8))
print(has_path(root, 20))`,
  },
  'trees-11': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
static N build(int[] pre,int[] in,int pl,int il,int n,Map<Integer,Integer> pos){if(n==0)return null;N root=new N(pre[pl]);int k=pos.get(root.v)-il;root.l=build(pre,in,pl+1,il,k,pos);root.r=build(pre,in,pl+1+k,il+k+1,n-k-1,pos);return root;}
public static void main(String[] a){int[] p={3,9,20,15,7},in={9,3,15,20,7};Map<Integer,Integer> m=new HashMap<>();for(int i=0;i<in.length;i++)m.put(in[i],i);N r=build(p,in,0,0,p.length,m);System.out.println(r.v);}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
def build(preorder, inorder):
positions = {value: i for i, value in enumerate(inorder)}
def make(start, low, high):
    if low >= high:
        return None
    value = preorder[start]
    split = positions[value]
    left_size = split - low
    return Node(value, make(start + 1, low, split), make(start + left_size + 1, split + 1, high))
return make(0, 0, len(inorder))
root = build([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])
print(root.value)`,
  },
  'trees-12': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
public static void main(String[] a){N r=new N(3);r.l=new N(1);r.r=new N(4);r.l.r=new N(2);int k=1;Deque<N>s=new ArrayDeque<>();while(r!=null||!s.isEmpty()){while(r!=null){s.push(r);r=r.l;}r=s.pop();if(--k==0){System.out.println(r.v);return;}r=r.r;}}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
self.value, self.left, self.right = value, left, right
def inorder(node):
if node:
    inorder(node.left)
    values.append(node.value)
    inorder(node.right)
root = Node(3, Node(1, None, Node(2)), Node(4))
values = []
inorder(root)
print(values[0])`,
  },
  'trees-13': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
static void ser(N n,StringBuilder s){if(n==null){s.append("#,");return;}s.append(n.v).append(',');ser(n.l,s);ser(n.r,s);}
public static void main(String[] a){N r=new N(1);r.l=new N(2);r.r=new N(3);StringBuilder s=new StringBuilder();ser(r,s);System.out.println(s);}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
def serialize(node):
if node is None:
    return "#"
return str(node.value) + "," + serialize(node.left) + "," + serialize(node.right)
root = Node(1, Node(2), Node(3))
print(serialize(root))`,
  },
  'trees-14': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
public static void main(String[] a){N r=new N(1);r.l=new N(2);r.r=new N(3);r.l.r=new N(5);r.r.r=new N(4);Queue<N>q=new ArrayDeque<>();q.add(r);List<Integer> out=new ArrayList<>();while(!q.isEmpty()){int z=q.size();for(int i=0;i<z;i++){N n=q.remove();if(i==z-1)out.add(n.v);if(n.l!=null)q.add(n.l);if(n.r!=null)q.add(n.r);}}System.out.println(out);}`,
    python: `from collections import deque
class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
root = Node(1, Node(2, None, Node(5)), Node(3, None, Node(4)))
queue, view = deque([root]), []
while queue:
size = len(queue)
for index in range(size):
    node = queue.popleft()
    if index == size - 1:
        view.append(node.value)
    if node.left:
        queue.append(node.left)
    if node.right:
        queue.append(node.right)
print(view)`,
  },
  'trees-15': {
    java: `static class N{int v;N l,r;N(int x){v=x;}}
static N prev=null;static void flat(N n){if(n==null)return;flat(n.r);flat(n.l);n.r=prev;n.l=null;prev=n;}
public static void main(String[] a){N r=new N(1);r.l=new N(2);r.r=new N(5);r.l.l=new N(3);r.l.r=new N(4);flat(r);List<Integer>o=new ArrayList<>();while(r!=null){o.add(r.v);r=r.r;}System.out.println(o);}`,
    python: `class Node:
def __init__(self, value, left=None, right=None):
    self.value, self.left, self.right = value, left, right
def flatten(root):
previous = None
def visit(node):
    nonlocal previous
    if node:
        visit(node.right)
        visit(node.left)
        node.right, node.left, previous = previous, None, node
visit(root)
return root
root = flatten(Node(1, Node(2, Node(3), Node(4)), Node(5)))
values = []
while root:
values.append(root.value)
root = root.right
print(values)`,
  },
  'graphs-1': {
    java: `public static void main(String[] a){char[][]g={{'1','1','0'},{'1','0','0'},{'0','0','1'}};int count=0;for(int i=0;i<g.length;i++)for(int j=0;j<g[0].length;j++)if(g[i][j]=='1'){count++;Queue<int[]>q=new ArrayDeque<>();q.add(new int[]{i,j});g[i][j]='0';while(!q.isEmpty()){int[]p=q.remove();for(int[]d:new int[][]{{1,0},{-1,0},{0,1},{0,-1}}){int x=p[0]+d[0],y=p[1]+d[1];if(x>=0&&y>=0&&x<g.length&&y<g[0].length&&g[x][y]=='1'){g[x][y]='0';q.add(new int[]{x,y});}}}}System.out.println(count);}`,
    python: `from collections import deque
grid = [list("110"), list("100"), list("001")]
islands = 0
for row in range(len(grid)):
for col in range(len(grid[0])):
    if grid[row][col] == "1":
        islands += 1
        grid[row][col] = "0"
        queue = deque([(row, col)])
        while queue:
            x, y = queue.popleft()
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < len(grid) and 0 <= ny < len(grid[0]) and grid[nx][ny] == "1":
                    grid[nx][ny] = "0"
                    queue.append((nx, ny))
print(islands)`,
  },
  'graphs-2': {
    java: `public static void main(String[] a){int[][]im={{1,1,1},{1,1,0},{1,0,1}};int old=im[1][1],color=2;Queue<int[]>q=new ArrayDeque<>();q.add(new int[]{1,1});im[1][1]=color;while(!q.isEmpty()){int[]p=q.remove();for(int[]d:new int[][]{{1,0},{-1,0},{0,1},{0,-1}}){int x=p[0]+d[0],y=p[1]+d[1];if(x>=0&&y>=0&&x<im.length&&y<im[0].length&&im[x][y]==old){im[x][y]=color;q.add(new int[]{x,y});}}}System.out.println(Arrays.deepToString(im));}`,
    python: `from collections import deque
image, sr, sc, color = [[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2
old = image[sr][sc]
queue = deque([(sr, sc)])
image[sr][sc] = color
while queue:
row, col = queue.popleft()
for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
    r, c = row + dr, col + dc
    if 0 <= r < len(image) and 0 <= c < len(image[0]) and image[r][c] == old:
        image[r][c] = color
        queue.append((r, c))
print(image)`,
  },
  'graphs-3': {
    java: `static class N{int v;List<N>ns=new ArrayList<>();N(int x){v=x;}}
static N clone(N n,Map<N,N>m){if(n==null)return null;if(m.containsKey(n))return m.get(n);N c=new N(n.v);m.put(n,c);for(N x:n.ns)c.ns.add(clone(x,m));return c;}
public static void main(String[]a){N x=new N(1),y=new N(2);x.ns.add(y);y.ns.add(x);N c=clone(x,new HashMap<>());System.out.println(c.v+"->"+c.ns.get(0).v);}`,
    python: `class Node:
def __init__(self, value):
    self.value, self.neighbors = value, []
def clone(node, copies=None):
if copies is None:
    copies = {}
if node is None:
    return None
if node in copies:
    return copies[node]
copies[node] = Node(node.value)
copies[node].neighbors = [clone(neighbor, copies) for neighbor in node.neighbors]
return copies[node]
x, y = Node(1), Node(2)
x.neighbors, y.neighbors = [y], [x]
copy = clone(x)
print(copy.value, copy.neighbors[0].value)`,
  },
  'graphs-4': {
    java: `public static void main(String[]a){int n=2;int[][]e={{1,0}};List<List<Integer>>g=new ArrayList<>();for(int i=0;i<n;i++)g.add(new ArrayList<>());for(int[]x:e)g.get(x[1]).add(x[0]);int[]d=new int[n];for(int[]x:e)d[x[0]]++;Queue<Integer>q=new ArrayDeque<>();for(int i=0;i<n;i++)if(d[i]==0)q.add(i);int seen=0;while(!q.isEmpty()){int u=q.remove();seen++;for(int v:g.get(u))if(--d[v]==0)q.add(v);}System.out.println(seen==n);}`,
    python: `from collections import deque
courses, prerequisites = 2, [[1, 0]]
graph, indegree = [[] for _ in range(courses)], [0] * courses
for course, prerequisite in prerequisites:
graph[prerequisite].append(course)
indegree[course] += 1
queue = deque(i for i, degree in enumerate(indegree) if degree == 0)
completed = 0
while queue:
course = queue.popleft()
completed += 1
for neighbor in graph[course]:
    indegree[neighbor] -= 1
    if indegree[neighbor] == 0:
        queue.append(neighbor)
print(completed == courses)`,
  },
  'graphs-5': {
    java: `public static void main(String[]a){int n=4;int[][]e={{1,0},{2,0},{3,1},{3,2}};List<List<Integer>>g=new ArrayList<>();int[]d=new int[n];for(int i=0;i<n;i++)g.add(new ArrayList<>());for(int[]x:e){g.get(x[1]).add(x[0]);d[x[0]]++;}Queue<Integer>q=new ArrayDeque<>();for(int i=0;i<n;i++)if(d[i]==0)q.add(i);List<Integer>o=new ArrayList<>();while(!q.isEmpty()){int u=q.remove();o.add(u);for(int v:g.get(u))if(--d[v]==0)q.add(v);}System.out.println(o.size()==n?o:List.of());}`,
    python: `from collections import deque
n, edges = 4, [[1, 0], [2, 0], [3, 1], [3, 2]]
graph, degree = [[] for _ in range(n)], [0] * n
for course, pre in edges:
graph[pre].append(course)
degree[course] += 1
queue = deque(i for i in range(n) if degree[i] == 0)
order = []
while queue:
node = queue.popleft()
order.append(node)
for nxt in graph[node]:
    degree[nxt] -= 1
    if degree[nxt] == 0:
        queue.append(nxt)
print(order if len(order) == n else [])`,
  },
  'graphs-6': {
    java: `public static void main(String[]a){int[][]g={{2,1,1},{1,1,0},{0,1,1}};Queue<int[]>q=new ArrayDeque<>();int fresh=0;for(int i=0;i<3;i++)for(int j=0;j<3;j++){if(g[i][j]==2)q.add(new int[]{i,j});if(g[i][j]==1)fresh++;}int t=0;while(!q.isEmpty()&&fresh>0){for(int z=q.size();z>0;z--){int[]p=q.remove();for(int[]d:new int[][]{{1,0},{-1,0},{0,1},{0,-1}}){int x=p[0]+d[0],y=p[1]+d[1];if(x>=0&&y>=0&&x<3&&y<3&&g[x][y]==1){g[x][y]=2;fresh--;q.add(new int[]{x,y});}}}t++;}System.out.println(fresh==0?t:-1);}`,
    python: `from collections import deque
grid = [[2, 1, 1], [1, 1, 0], [0, 1, 1]]
queue, fresh = deque(), 0
for r in range(3):
for c in range(3):
    if grid[r][c] == 2:
        queue.append((r, c))
    elif grid[r][c] == 1:
        fresh += 1
minutes = 0
while queue and fresh:
for _ in range(len(queue)):
    row, col = queue.popleft()
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        r, c = row + dr, col + dc
        if 0 <= r < 3 and 0 <= c < 3 and grid[r][c] == 1:
            grid[r][c] = 2
            fresh -= 1
            queue.append((r, c))
minutes += 1
print(minutes if fresh == 0 else -1)`,
  },
  'graphs-7': {
    java: `public static void main(String[]a){int[][]h={{1,2,2,3,5},{3,2,3,4,4},{2,4,5,3,1},{6,7,1,4,5},{5,1,1,2,4}};int m=5,n=5;boolean[][]p=new boolean[m][n],q=new boolean[m][n];Queue<int[]>a1=new ArrayDeque<>(),a2=new ArrayDeque<>();for(int i=0;i<m;i++){a1.add(new int[]{i,0});a2.add(new int[]{i,n-1});}for(int j=0;j<n;j++){a1.add(new int[]{0,j});a2.add(new int[]{m-1,j});}for(Queue<int[]>z:new Queue[]{a1,a2}){boolean[][]v=z==a1?p:q;while(!z.isEmpty()){int[]x=z.remove();if(v[x[0]][x[1]])continue;v[x[0]][x[1]]=true;for(int[]d:new int[][]{{1,0},{-1,0},{0,1},{0,-1}}){int r=x[0]+d[0],c=x[1]+d[1];if(r>=0&&c>=0&&r<m&&c<n&&h[r][c]>=h[x[0]][x[1]])z.add(new int[]{r,c});}}}List<String>o=new ArrayList<>();for(int i=0;i<m;i++)for(int j=0;j<n;j++)if(p[i][j]&&q[i][j])o.add("["+i+","+j+"]");System.out.println(o);}`,
    python: `from collections import deque
heights = [[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]]
rows, cols = len(heights), len(heights[0])
def reach(starts):
seen, queue = set(starts), deque(starts)
while queue:
    r, c = queue.popleft()
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        x, y = r + dr, c + dc
        if 0 <= x < rows and 0 <= y < cols and heights[x][y] >= heights[r][c] and (x, y) not in seen:
            seen.add((x, y))
            queue.append((x, y))
return seen
pacific = reach([(r, 0) for r in range(rows)] + [(0, c) for c in range(cols)])
atlantic = reach([(r, cols - 1) for r in range(rows)] + [(rows - 1, c) for c in range(cols)])
print(sorted(pacific & atlantic))`,
  },
  'graphs-8': {
    java: `static int root(int[]p,int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;}
public static void main(String[]a){int n=5;int[][]e={{0,1},{0,2},{0,3},{1,4}};int[]p=new int[n];for(int i=0;i<n;i++)p[i]=i;boolean ok=e.length==n-1;for(int[]x:e){int r=root(p,x[0]),s=root(p,x[1]);if(r==s)ok=false;else p[r]=s;}System.out.println(ok);}`,
    python: `n, edges = 5, [[0, 1], [0, 2], [0, 3], [1, 4]]
parent = list(range(n))
def find(x):
while parent[x] != x:
    parent[x] = parent[parent[x]]
    x = parent[x]
return x
valid = len(edges) == n - 1
for left, right in edges:
a, b = find(left), find(right)
if a == b:
    valid = False
else:
    parent[a] = b
print(valid)`,
  },
  'graphs-9': {
    java: `static int f(int[]p,int x){if(p[x]!=x)p[x]=f(p,p[x]);return p[x];}
public static void main(String[]a){int[][]e={{1,2},{1,3},{2,3}};int[]p=new int[4];for(int i=1;i<4;i++)p[i]=i;for(int[]x:e){int u=f(p,x[0]),v=f(p,x[1]);if(u==v){System.out.println(Arrays.toString(x));return;}p[u]=v;}}`,
    python: `edges = [[1, 2], [1, 3], [2, 3]]
parent = list(range(4))
def find(x):
if parent[x] != x:
    parent[x] = find(parent[x])
return parent[x]
for left, right in edges:
a, b = find(left), find(right)
if a == b:
    print([left, right])
    break
parent[a] = b`,
  },
  'graphs-10': {
    java: `public static void main(String[]a){int n=4,src=2;int[][]e={{2,1,1},{2,3,1},{3,4,1}};List<int[]>[]g=new List[n+1];for(int i=1;i<=n;i++)g[i]=new ArrayList<>();for(int[]x:e)g[x[0]].add(new int[]{x[1],x[2]});int[]d=new int[n+1];Arrays.fill(d,Integer.MAX_VALUE);d[src]=0;PriorityQueue<int[]>q=new PriorityQueue<>(Comparator.comparingInt(x->x[1]));q.add(new int[]{src,0});while(!q.isEmpty()){int[]x=q.poll();if(x[1]!=d[x[0]])continue;for(int[]y:g[x[0]])if(d[y[0]]>x[1]+y[1]){d[y[0]]=x[1]+y[1];q.add(new int[]{y[0],d[y[0]]});}}int max=0;for(int i=1;i<=n;i++){if(d[i]==Integer.MAX_VALUE){System.out.println(-1);return;}max=Math.max(max,d[i]);}System.out.println(max);}`,
    python: `import heapq
n, source = 4, 2
edges = [[2, 1, 1], [2, 3, 1], [3, 4, 1]]
graph = [[] for _ in range(n + 1)]
for u, v, weight in edges:
graph[u].append((v, weight))
distance = [float("inf")] * (n + 1)
distance[source] = 0
heap = [(0, source)]
while heap:
cost, node = heapq.heappop(heap)
if cost != distance[node]:
    continue
for neighbor, weight in graph[node]:
    candidate = cost + weight
    if candidate < distance[neighbor]:
        distance[neighbor] = candidate
        heapq.heappush(heap, (candidate, neighbor))
print(max(distance[1:]) if all(x < float("inf") for x in distance[1:]) else -1)`,
  },
  'graphs-11': {
    java: `public static void main(String[]a){String begin="hit",end="cog";Set<String>words=new HashSet<>(List.of("hot","dot","dog","lot","log","cog"));Queue<String>q=new ArrayDeque<>();q.add(begin);Set<String>seen=new HashSet<>();seen.add(begin);int level=1;while(!q.isEmpty()){for(int z=q.size();z>0;z--){String s=q.remove();if(s.equals(end)){System.out.println(level);return;}char[]c=s.toCharArray();for(int i=0;i<c.length;i++){char old=c[i];for(char x='a';x<='z';x++){c[i]=x;String t=new String(c);if(words.contains(t)&&seen.add(t))q.add(t);}c[i]=old;}}level++;}System.out.println(0);}`,
    python: `from collections import deque
begin, end = "hit", "cog"
words = {"hot", "dot", "dog", "lot", "log", "cog"}
queue, seen, steps = deque([(begin, 1)]), {begin}, 0
while queue:
word, steps = queue.popleft()
if word == end:
    break
for i in range(len(word)):
    for char in "abcdefghijklmnopqrstuvwxyz":
        nxt = word[:i] + char + word[i + 1:]
        if nxt in words and nxt not in seen:
            seen.add(nxt)
            queue.append((nxt, steps + 1))
print(steps if end in seen else 0)`,
  },
  'graphs-12': {
    java: `static int f(int[]p,int x){if(p[x]!=x)p[x]=f(p,p[x]);return p[x];}
public static void main(String[]a){List<List<String>>acc=List.of(List.of("John","a@mail","b@mail"),List.of("John","b@mail","c@mail"),List.of("Mary","m@mail"));Map<String,Integer>owner=new HashMap<>();int[]p={0,1,2};for(int i=0;i<acc.size();i++)for(int j=1;j<acc.get(i).size();j++){String e=acc.get(i).get(j);if(owner.containsKey(e))p[f(p,i)]=f(p,owner.get(e));else owner.put(e,i);}Map<Integer,TreeSet<String>>g=new TreeMap<>();for(String e:owner.keySet())g.computeIfAbsent(f(p,owner.get(e)),k->new TreeSet<>()).add(e);for(int i:g.keySet()){List<String>row=new ArrayList<>();row.add(acc.get(i).get(0));row.addAll(g.get(i));System.out.println(row);}}`,
    python: `accounts = [["John", "a@mail", "b@mail"], ["John", "b@mail", "c@mail"], ["Mary", "m@mail"]]
parent = list(range(len(accounts)))
def find(x):
if parent[x] != x:
    parent[x] = find(parent[x])
return parent[x]
owner = {}
for i, account in enumerate(accounts):
for email in account[1:]:
    if email in owner:
        parent[find(i)] = find(owner[email])
    else:
        owner[email] = i
groups = {}
for email, i in owner.items():
groups.setdefault(find(i), set()).add(email)
print([[accounts[i][0]] + sorted(emails) for i, emails in sorted(groups.items())])`,
  },
  'graphs-13': {
    java: `public static void main(String[]a){int[][]g={{0,1},{1,0}};int n=2;Queue<int[]>q=new ArrayDeque<>();boolean[][]v=new boolean[n][n];if(g[0][0]==0){q.add(new int[]{0,0,1});v[0][0]=true;}int ans=-1;while(!q.isEmpty()){int[]p=q.remove();if(p[0]==n-1&&p[1]==n-1){ans=p[2];break;}for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){int x=p[0]+i,y=p[1]+j;if(x>=0&&y>=0&&x<n&&y<n&&g[x][y]==0&&!v[x][y]){v[x][y]=true;q.add(new int[]{x,y,p[2]+1});}}}System.out.println(ans);}`,
    python: `from collections import deque
grid = [[0, 1], [1, 0]]
n = len(grid)
queue, seen = deque([(0, 0, 1)]), {(0, 0)} if grid[0][0] == 0 else set()
answer = -1
while queue:
row, col, distance = queue.popleft()
if (row, col) == (n - 1, n - 1):
    answer = distance
    break
for dr in (-1, 0, 1):
    for dc in (-1, 0, 1):
        r, c = row + dr, col + dc
        if 0 <= r < n and 0 <= c < n and grid[r][c] == 0 and (r, c) not in seen:
            seen.add((r, c))
            queue.append((r, c, distance + 1))
print(answer)`,
  },
  'graphs-14': {
    java: `public static void main(String[]a){char[][]b={{'X','X','X','X'},{'X','O','O','X'},{'X','X','O','X'},{'X','O','X','X'}};int m=4,n=4;Queue<int[]>q=new ArrayDeque<>();for(int i=0;i<m;i++)for(int j=0;j<n;j++)if((i==0||j==0||i==m-1||j==n-1)&&b[i][j]=='O'){b[i][j]='S';q.add(new int[]{i,j});}while(!q.isEmpty()){int[]p=q.remove();for(int[]d:new int[][]{{1,0},{-1,0},{0,1},{0,-1}}){int x=p[0]+d[0],y=p[1]+d[1];if(x>=0&&y>=0&&x<m&&y<n&&b[x][y]=='O'){b[x][y]='S';q.add(new int[]{x,y});}}}for(int i=0;i<m;i++)for(int j=0;j<n;j++)b[i][j]=b[i][j]=='S'?'O':b[i][j]=='O'?'X':b[i][j];System.out.println(Arrays.deepToString(b));}`,
    python: `from collections import deque
board = [list("XXXX"), list("XOOX"), list("XXOX"), list("XOXX")]
rows, cols = len(board), len(board[0])
queue = deque()
for r in range(rows):
for c in range(cols):
    if (r in (0, rows - 1) or c in (0, cols - 1)) and board[r][c] == "O":
        board[r][c] = "S"
        queue.append((r, c))
while queue:
r, c = queue.popleft()
for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
    x, y = r + dr, c + dc
    if 0 <= x < rows and 0 <= y < cols and board[x][y] == "O":
        board[x][y] = "S"
        queue.append((x, y))
for r in range(rows):
for c in range(cols):
    board[r][c] = "O" if board[r][c] == "S" else "X" if board[r][c] == "O" else board[r][c]
print(board)`,
  },
  'graphs-15': {
    java: `public static void main(String[]a){Map<String,Map<String,Double>>g=new HashMap<>();String[]u={"a","b"};double[]v={2.0,3.0};for(int i=0;i<u.length;i++){g.computeIfAbsent(u[i],k->new HashMap<>()).put(v[i]==2?"b":"c",v[i]);g.computeIfAbsent(v[i]==2?"b":"c",k->new HashMap<>()).put(u[i],1/v[i]);}String start="a",end="c";Queue<String>q=new ArrayDeque<>();Queue<Double>vals=new ArrayDeque<>();Set<String>s=new HashSet<>();q.add(start);vals.add(1.0);s.add(start);double answer=-1;while(!q.isEmpty()){String x=q.remove();double d=vals.remove();if(x.equals(end)){answer=d;break;}for(String y:g.getOrDefault(x,Map.of()).keySet())if(s.add(y)){q.add(y);vals.add(d*g.get(x).get(y));}}System.out.println(answer);}`,
    python: `from collections import deque
equations, values, queries = [["a", "b"], ["b", "c"]], [2.0, 3.0], [["a", "c"]]
graph = {}
for (left, right), value in zip(equations, values):
graph.setdefault(left, {})[right] = value
graph.setdefault(right, {})[left] = 1 / value
answers = []
for start, end in queries:
queue, seen = deque([(start, 1.0)]), {start}
result = -1.0
if start in graph and end in graph:
    while queue:
        node, product = queue.popleft()
        if node == end:
            result = product
            break
        for neighbor, ratio in graph[node].items():
            if neighbor not in seen:
                seen.add(neighbor)
                queue.append((neighbor, product * ratio))
answers.append(result)
print(answers)`,
  },
  'backtracking-1': {
    java: `static void subsets(int[]n,int i,List<Integer>p,List<List<Integer>>o){if(i==n.length){o.add(new ArrayList<>(p));return;}subsets(n,i+1,p,o);p.add(n[i]);subsets(n,i+1,p,o);p.remove(p.size()-1);}
public static void main(String[]a){List<List<Integer>>o=new ArrayList<>();subsets(new int[]{1,2,3},0,new ArrayList<>(),o);System.out.println(o);}`,
    python: `def subsets(nums):
    result = []
    def visit(index, path):
        if index == len(nums):
            result.append(path[:])
            return
        visit(index + 1, path)
        path.append(nums[index])
        visit(index + 1, path)
        path.pop()
    visit(0, [])
    return result
print(subsets([1, 2, 3]))`,
  },
  'backtracking-2': {
    java: `static void go(int[]n,int i,List<Integer>p,List<List<Integer>>o){o.add(new ArrayList<>(p));for(int j=i;j<n.length;j++){if(j>i&&n[j]==n[j-1])continue;p.add(n[j]);go(n,j+1,p,o);p.remove(p.size()-1);}}
public static void main(String[]a){int[]n={1,2,2};Arrays.sort(n);List<List<Integer>>o=new ArrayList<>();go(n,0,new ArrayList<>(),o);System.out.println(o);}`,
    python: `nums = [1, 2, 2]
nums.sort()
result = []
def visit(start, path):
    result.append(path[:])
    for index in range(start, len(nums)):
        if index > start and nums[index] == nums[index - 1]:
            continue
        visit(index + 1, path + [nums[index]])
visit(0, [])
print(result)`,
  },
  'backtracking-3': {
    java: `static void perm(int[]n,boolean[]u,List<Integer>p,List<List<Integer>>o){if(p.size()==n.length){o.add(new ArrayList<>(p));return;}for(int i=0;i<n.length;i++)if(!u[i]){u[i]=true;p.add(n[i]);perm(n,u,p,o);p.remove(p.size()-1);u[i]=false;}}
public static void main(String[]a){int[]n={1,2,3};List<List<Integer>>o=new ArrayList<>();perm(n,new boolean[n.length],new ArrayList<>(),o);System.out.println(o);}`,
    python: `nums, result = [1, 2, 3], []
def visit(path, used):
    if len(path) == len(nums):
        result.append(path[:])
        return
    for i, value in enumerate(nums):
        if not used[i]:
            used[i] = True
            visit(path + [value], used)
            used[i] = False
visit([], [False] * len(nums))
print(result)`,
  },
  'backtracking-4': {
    java: `static void go(int[]c,int i,int rem,List<Integer>p,List<List<Integer>>o){if(rem==0){o.add(new ArrayList<>(p));return;}for(int j=i;j<c.length&&c[j]<=rem;j++){p.add(c[j]);go(c,j,rem-c[j],p,o);p.remove(p.size()-1);}}
public static void main(String[]a){int[]c={2,3,6,7};List<List<Integer>>o=new ArrayList<>();go(c,0,7,new ArrayList<>(),o);System.out.println(o);}`,
    python: `candidates, target, result = [2, 3, 6, 7], 7, []
def visit(start, remaining, path):
    if remaining == 0:
        result.append(path[:])
        return
    for i in range(start, len(candidates)):
        if candidates[i] > remaining:
            break
        visit(i, remaining - candidates[i], path + [candidates[i]])
visit(0, target, [])
print(result)`,
  },
  'backtracking-5': {
    java: `static void go(int[]c,int i,int rem,List<Integer>p,List<List<Integer>>o){if(rem==0){o.add(new ArrayList<>(p));return;}for(int j=i;j<c.length;j++){if(j>i&&c[j]==c[j-1])continue;if(c[j]>rem)break;p.add(c[j]);go(c,j+1,rem-c[j],p,o);p.remove(p.size()-1);}}
public static void main(String[]a){int[]c={10,1,2,7,6,1,5};Arrays.sort(c);List<List<Integer>>o=new ArrayList<>();go(c,0,8,new ArrayList<>(),o);System.out.println(o);}`,
    python: `nums, target, result = sorted([10, 1, 2, 7, 6, 1, 5]), 8, []
def visit(start, remaining, path):
    if remaining == 0:
        result.append(path[:])
        return
    for i in range(start, len(nums)):
        if i > start and nums[i] == nums[i - 1]:
            continue
        if nums[i] > remaining:
            break
        visit(i + 1, remaining - nums[i], path + [nums[i]])
visit(0, target, [])
print(result)`,
  },
  'backtracking-6': {
    java: `static void go(String d,int i,String p,String[]m,List<String>o){if(i==d.length()){o.add(p);return;}for(char c:m[d.charAt(i)-'0'].toCharArray())go(d,i+1,p+c,m,o);}
public static void main(String[]a){String d="23";List<String>o=new ArrayList<>();if(!d.isEmpty())go(d,0,"",new String[]{"","","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"},o);System.out.println(o);}`,
    python: `digits = "23"
mapping = ["", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"]
result = []
def visit(index, path):
    if index == len(digits):
        result.append(path)
        return
    for char in mapping[int(digits[index])]:
        visit(index + 1, path + char)
if digits:
    visit(0, "")
print(result)`,
  },
  'backtracking-7': {
    java: `static void go(int n,int o,int c,String s,List<String>r){if(s.length()==2*n){r.add(s);return;}if(o<n)go(n,o+1,c,s+"(",r);if(c<o)go(n,o,c+1,s+")",r);}
public static void main(String[]a){List<String>r=new ArrayList<>();go(3,0,0,"",r);System.out.println(r);}`,
    python: `n, result = 3, []
def visit(opened, closed, path):
    if len(path) == 2 * n:
        result.append(path)
        return
    if opened < n:
        visit(opened + 1, closed, path + "(")
    if closed < opened:
        visit(opened, closed + 1, path + ")")
visit(0, 0, "")
print(result)`,
  },
  'backtracking-8': {
    java: `static boolean search(char[][]b,String w,int i,int r,int c){if(i==w.length())return true;if(r<0||c<0||r==b.length||c==b[0].length||b[r][c]!=w.charAt(i))return false;char x=b[r][c];b[r][c]='#';boolean ok=search(b,w,i+1,r+1,c)||search(b,w,i+1,r-1,c)||search(b,w,i+1,r,c+1)||search(b,w,i+1,r,c-1);b[r][c]=x;return ok;}
public static void main(String[]a){char[][]b={{'A','B','C','E'},{'S','F','C','S'},{'A','D','E','E'}};boolean ok=false;for(int i=0;i<3;i++)for(int j=0;j<4;j++)ok|=search(b,"ABCCED",0,i,j);System.out.println(ok);}`,
    python: `board, word = [list("ABCE"), list("SFCS"), list("ADEE")], "ABCCED"
def search(row, col, index):
    if index == len(word):
        return True
    if row < 0 or col < 0 or row == len(board) or col == len(board[0]) or board[row][col] != word[index]:
        return False
    char = board[row][col]
    board[row][col] = "#"
    found = search(row + 1, col, index + 1) or search(row - 1, col, index + 1) or search(row, col + 1, index + 1) or search(row, col - 1, index + 1)
    board[row][col] = char
    return found
print(any(search(r, c, 0) for r in range(len(board)) for c in range(len(board[0]))))`,
  },
  'backtracking-9': {
    java: `static boolean pal(String s,int l,int r){while(l<r)if(s.charAt(l++)!=s.charAt(r--))return false;return true;}
static void go(String s,int i,List<String>p,List<List<String>>o){if(i==s.length()){o.add(new ArrayList<>(p));return;}for(int j=i;j<s.length();j++)if(pal(s,i,j)){p.add(s.substring(i,j+1));go(s,j+1,p,o);p.remove(p.size()-1);}}
public static void main(String[]a){List<List<String>>o=new ArrayList<>();go("aab",0,new ArrayList<>(),o);System.out.println(o);}`,
    python: `text, result = "aab", []
def visit(start, path):
    if start == len(text):
        result.append(path[:])
        return
    for end in range(start + 1, len(text) + 1):
        part = text[start:end]
        if part == part[::-1]:
            visit(end, path + [part])
visit(0, [])
print(result)`,
  },
  'backtracking-10': {
    java: `static void place(int n,int r,boolean[]c,boolean[]d1,boolean[]d2,List<String>p,List<List<String>>o){if(r==n){o.add(new ArrayList<>(p));return;}for(int j=0;j<n;j++)if(!c[j]&&!d1[r-j+n]&&!d2[r+j]){c[j]=d1[r-j+n]=d2[r+j]=true;char[]row=".".repeat(n).toCharArray();row[j]='Q';p.add(new String(row));place(n,r+1,c,d1,d2,p,o);p.remove(p.size()-1);c[j]=d1[r-j+n]=d2[r+j]=false;}}
public static void main(String[]a){int n=4;List<List<String>>o=new ArrayList<>();place(n,0,new boolean[n],new boolean[2*n],new boolean[2*n],new ArrayList<>(),o);System.out.println(o.size());}`,
    python: `n, result = 4, []
def place(row, cols, diag1, diag2, board):
    if row == n:
        result.append(board[:])
        return
    for col in range(n):
        if col not in cols and row - col not in diag1 and row + col not in diag2:
            place(row + 1, cols | {col}, diag1 | {row - col}, diag2 | {row + col}, board + ["." * col + "Q" + "." * (n - col - 1)])
place(0, set(), set(), set(), [])
print(len(result))`,
  },
  'backtracking-11': {
    java: `static void go(String s,int i,List<String>p,List<String>o){if(p.size()==4){if(i==s.length())o.add(String.join(".",p));return;}for(int len=1;len<=3&&i+len<=s.length();len++){String x=s.substring(i,i+len);if(x.length()>1&&x.charAt(0)=='0'||Integer.parseInt(x)>255)continue;p.add(x);go(s,i+len,p,o);p.remove(p.size()-1);}}
public static void main(String[]a){List<String>o=new ArrayList<>();go("25525511135",0,new ArrayList<>(),o);System.out.println(o);}`,
    python: `text, result = "25525511135", []
def visit(index, parts):
    if len(parts) == 4:
        if index == len(text):
            result.append(".".join(parts))
        return
    for length in range(1, 4):
        piece = text[index:index + length]
        if len(piece) != length or (length > 1 and piece[0] == "0") or int(piece) > 255:
            continue
        visit(index + length, parts + [piece])
visit(0, [])
print(result)`,
  },
  'backtracking-12': {
    java: `static void go(int start,int k,int rem,List<Integer>p,List<List<Integer>>o){if(k==0){if(rem==0)o.add(new ArrayList<>(p));return;}for(int x=start;x<=9&&x<=rem;x++){p.add(x);go(x+1,k-1,rem-x,p,o);p.remove(p.size()-1);}}
public static void main(String[]a){List<List<Integer>>o=new ArrayList<>();go(1,3,9,new ArrayList<>(),o);System.out.println(o);}`,
    python: `result = []
def visit(start, count, remaining, path):
    if count == 0:
        if remaining == 0:
            result.append(path[:])
        return
    for digit in range(start, 10):
        if digit > remaining:
            break
        visit(digit + 1, count - 1, remaining - digit, path + [digit])
visit(1, 3, 9, [])
print(result)`,
  },
  'backtracking-13': {
    java: `static boolean solve(char[][]b,int pos){if(pos==81)return true;int r=pos/9,c=pos%9;if(b[r][c]!='.')return solve(b,pos+1);for(char x='1';x<='9';x++){boolean ok=true;for(int i=0;i<9;i++)if(b[r][i]==x||b[i][c]==x||b[r/3*3+i/3][c/3*3+i%3]==x)ok=false;if(ok){b[r][c]=x;if(solve(b,pos+1))return true;b[r][c]='.';}}return false;}
public static void main(String[]a){char[][]b={"53..7....".toCharArray(),"6..195...".toCharArray(),".98....6.".toCharArray(),"8...6...3".toCharArray(),"4..8.3..1".toCharArray(),"7...2...6".toCharArray(),".6....28.".toCharArray(),"...419..5".toCharArray(),"....8..79".toCharArray()};solve(b,0);System.out.println(new String(b[0]));}`,
    python: `board = [list(row) for row in ["53..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1", "7...2...6", ".6....28.", "...419..5", "....8..79"]]
def solve():
    for row in range(9):
        for col in range(9):
            if board[row][col] == ".":
                for digit in "123456789":
                    box = [board[r][c] for r in range(row // 3 * 3, row // 3 * 3 + 3) for c in range(col // 3 * 3, col // 3 * 3 + 3)]
                    if digit not in board[row] and all(board[r][col] != digit for r in range(9)) and digit not in box:
                        board[row][col] = digit
                        if solve():
                            return True
                        board[row][col] = "."
                return False
    return True
solve()
print("".join(board[0]))`,
  },
  'backtracking-14': {
    java: `static boolean go(int[]a,int i,int[]s,int target){if(i==a.length)return s[0]==target&&s[1]==target&&s[2]==target;for(int j=0;j<4;j++){if(s[j]+a[i]>target)continue;s[j]+=a[i];if(go(a,i+1,s,target))return true;s[j]-=a[i];}return false;}
public static void main(String[]a){int[]m={1,1,2,2,2};Arrays.sort(m);for(int l=0,r=m.length-1;l<r;l++,r--){int x=m[l];m[l]=m[r];m[r]=x;}int sum=Arrays.stream(m).sum();System.out.println(sum%4==0&&m[0]<=sum/4&&go(m,0,new int[4],sum/4));}`,
    python: `sticks = sorted([1, 1, 2, 2, 2], reverse=True)
target = sum(sticks) // 4
sides = [0] * 4
def assign(index):
    if index == len(sticks):
        return all(side == target for side in sides)
    for i in range(4):
        if sides[i] + sticks[index] <= target:
            sides[i] += sticks[index]
            if assign(index + 1):
                return True
            sides[i] -= sticks[index]
        if sides[i] == 0:
            break
    return False
print(sum(sticks) % 4 == 0 and sticks[0] <= target and assign(0))`,
  },
  'backtracking-15': {
    java: `static boolean go(int[]a,int i,int[]s,int target){if(i==a.length)return true;Set<Integer>seen=new HashSet<>();for(int j=0;j<s.length;j++)if(seen.add(s[j])&&s[j]+a[i]<=target){s[j]+=a[i];if(go(a,i+1,s,target))return true;s[j]-=a[i];}return false;}
public static void main(String[]a){int[]n={4,3,2,3,5,2,1};Arrays.sort(n);for(int l=0,r=n.length-1;l<r;l++,r--){int x=n[l];n[l]=n[r];n[r]=x;}int sum=Arrays.stream(n).sum(),k=4;System.out.println(sum%k==0&&go(n,0,new int[k],sum/k));}`,
    python: `nums, k = sorted([4, 3, 2, 3, 5, 2, 1], reverse=True), 4
target, buckets = sum(nums) // k, [0] * k
def assign(index):
    if index == len(nums):
        return True
    tried = set()
    for i in range(k):
        if buckets[i] not in tried and buckets[i] + nums[index] <= target:
            tried.add(buckets[i])
            buckets[i] += nums[index]
            if assign(index + 1):
                return True
            buckets[i] -= nums[index]
    return False
print(sum(nums) % k == 0 and assign(0))`,
  },
  'dynamic-programming-1': {
    java: `public static void main(String[]a){int n=5,x=1,y=1;for(int i=2;i<=n;i++){int z=x+y;x=y;y=z;}System.out.println(n==0?1:y);}`,
    python: `n = 5
previous, current = 1, 1
for _ in range(2, n + 1):
    previous, current = current, previous + current
print(1 if n == 0 else current)`,
  },
  'dynamic-programming-2': {
    java: `public static void main(String[]a){int[]h={2,7,9,3,1};int take=0,skip=0;for(int x:h){int next=Math.max(skip,take+x);take=skip;skip=next;}System.out.println(skip);}`,
    python: `houses = [2, 7, 9, 3, 1]
two_back, one_back = 0, 0
for value in houses:
    two_back, one_back = one_back, max(one_back, two_back + value)
print(one_back)`,
  },
  'dynamic-programming-3': {
    java: `static int rob(int[]a,int l,int r){int x=0,y=0;for(int i=l;i<r;i++){int z=Math.max(y,x+a[i]);x=y;y=z;}return y;}
public static void main(String[]a){int[]n={2,3,2};System.out.println(n.length==1?n[0]:Math.max(rob(n,0,n.length-1),rob(n,1,n.length)));}`,
    python: `nums = [2, 3, 2]
def rob(values):
    two_back = one_back = 0
    for value in values:
        two_back, one_back = one_back, max(one_back, two_back + value)
    return one_back
print(nums[0] if len(nums) == 1 else max(rob(nums[:-1]), rob(nums[1:])))`,
  },
  'dynamic-programming-4': {
    java: `public static void main(String[]a){int[]coins={1,2,5};int amount=11;int[]dp=new int[amount+1];Arrays.fill(dp,amount+1);dp[0]=0;for(int x=1;x<=amount;x++)for(int c:coins)if(c<=x)dp[x]=Math.min(dp[x],dp[x-c]+1);System.out.println(dp[amount]>amount?-1:dp[amount]);}`,
    python: `coins, amount = [1, 2, 5], 11
dp = [amount + 1] * (amount + 1)
dp[0] = 0
for value in range(1, amount + 1):
    for coin in coins:
        if coin <= value:
            dp[value] = min(dp[value], dp[value - coin] + 1)
print(dp[amount] if dp[amount] <= amount else -1)`,
  },
  'dynamic-programming-5': {
    java: `public static void main(String[]a){int[]n={10,9,2,5,3,7,101,18};int[]t=new int[n.length];int size=0;for(int x:n){int l=0,r=size;while(l<r){int m=(l+r)/2;if(t[m]<x)l=m+1;else r=m;}t[l]=x;if(l==size)size++;}System.out.println(size);}`,
    python: `from bisect import bisect_left
nums, tails = [10, 9, 2, 5, 3, 7, 101, 18], []
for value in nums:
    index = bisect_left(tails, value)
    if index == len(tails):
        tails.append(value)
    else:
        tails[index] = value
print(len(tails))`,
  },
  'dynamic-programming-6': {
    java: `public static void main(String[]a){String s="leetcode";Set<String>d=Set.of("leet","code");boolean[]dp=new boolean[s.length()+1];dp[0]=true;for(int i=1;i<=s.length();i++)for(int j=0;j<i;j++)if(dp[j]&&d.contains(s.substring(j,i)))dp[i]=true;System.out.println(dp[s.length()]);}`,
    python: `text, words = "leetcode", {"leet", "code"}
dp = [False] * (len(text) + 1)
dp[0] = True
for end in range(1, len(text) + 1):
    for start in range(end):
        if dp[start] and text[start:end] in words:
            dp[end] = True
            break
print(dp[-1])`,
  },
  'dynamic-programming-7': {
    java: `public static void main(String[]a){int m=3,n=7;int[]dp=new int[n];Arrays.fill(dp,1);for(int i=1;i<m;i++)for(int j=1;j<n;j++)dp[j]+=dp[j-1];System.out.println(dp[n-1]);}`,
    python: `rows, cols = 3, 7
dp = [1] * cols
for _ in range(1, rows):
    for col in range(1, cols):
        dp[col] += dp[col - 1]
print(dp[-1])`,
  },
  'dynamic-programming-8': {
    java: `public static void main(String[]a){int[][]g={{1,3,1},{1,5,1},{4,2,1}};for(int i=0;i<3;i++)for(int j=0;j<3;j++)if(i+j>0)g[i][j]+=Math.min(i==0?Integer.MAX_VALUE:g[i-1][j],j==0?Integer.MAX_VALUE:g[i][j-1]);System.out.println(g[2][2]);}`,
    python: `grid = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]
for row in range(len(grid)):
    for col in range(len(grid[0])):
        if row + col:
            above = grid[row - 1][col] if row else float("inf")
            left = grid[row][col - 1] if col else float("inf")
            grid[row][col] += min(above, left)
print(grid[-1][-1])`,
  },
  'dynamic-programming-9': {
    java: `public static void main(String[]a){String x="abcde",y="ace";int[][]d=new int[x.length()+1][y.length()+1];for(int i=1;i<=x.length();i++)for(int j=1;j<=y.length();j++)d[i][j]=x.charAt(i-1)==y.charAt(j-1)?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);System.out.println(d[x.length()][y.length()]);}`,
    python: `a, b = "abcde", "ace"
dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        dp[i][j] = dp[i - 1][j - 1] + 1 if a[i - 1] == b[j - 1] else max(dp[i - 1][j], dp[i][j - 1])
print(dp[-1][-1])`,
  },
  'dynamic-programming-10': {
    java: `public static void main(String[]a){String x="horse",y="ros";int[][]d=new int[x.length()+1][y.length()+1];for(int i=0;i<=x.length();i++)d[i][0]=i;for(int j=0;j<=y.length();j++)d[0][j]=j;for(int i=1;i<=x.length();i++)for(int j=1;j<=y.length();j++)d[i][j]=x.charAt(i-1)==y.charAt(j-1)?d[i-1][j-1]:1+Math.min(d[i-1][j-1],Math.min(d[i-1][j],d[i][j-1]));System.out.println(d[x.length()][y.length()]);}`,
    python: `a, b = "horse", "ros"
dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(len(a) + 1):
    dp[i][0] = i
for j in range(len(b) + 1):
    dp[0][j] = j
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        dp[i][j] = dp[i - 1][j - 1] if a[i - 1] == b[j - 1] else 1 + min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1])
print(dp[-1][-1])`,
  },
  'dynamic-programming-11': {
    java: `public static void main(String[]a){int[]w={1,3,4,5},v={1,4,5,7};int cap=7;int[]dp=new int[cap+1];for(int i=0;i<w.length;i++)for(int c=cap;c>=w[i];c--)dp[c]=Math.max(dp[c],dp[c-w[i]]+v[i]);System.out.println(dp[cap]);}`,
    python: `weights, values, capacity = [1, 3, 4, 5], [1, 4, 5, 7], 7
dp = [0] * (capacity + 1)
for weight, value in zip(weights, values):
    for current in range(capacity, weight - 1, -1):
        dp[current] = max(dp[current], dp[current - weight] + value)
print(dp[capacity])`,
  },
  'dynamic-programming-12': {
    java: `public static void main(String[]a){int[]n={1,5,11,5};int sum=Arrays.stream(n).sum();boolean[]d=new boolean[sum/2+1];d[0]=true;for(int x:n)for(int j=d.length-1;j>=x;j--)d[j]|=d[j-x];System.out.println(sum%2==0&&d[sum/2]);}`,
    python: `nums = [1, 5, 11, 5]
total = sum(nums)
possible = [False] * (total // 2 + 1)
possible[0] = True
for value in nums:
    for target in range(len(possible) - 1, value - 1, -1):
        possible[target] = possible[target] or possible[target - value]
print(total % 2 == 0 and possible[total // 2])`,
  },
  'dynamic-programming-13': {
    java: `public static void main(String[]a){String s="226";int[]d=new int[s.length()+1];d[0]=1;for(int i=1;i<=s.length();i++){if(s.charAt(i-1)!='0')d[i]+=d[i-1];if(i>1&&s.charAt(i-2)!='0'&&Integer.parseInt(s.substring(i-2,i))<=26)d[i]+=d[i-2];}System.out.println(d[s.length()]);}`,
    python: `text = "226"
dp = [0] * (len(text) + 1)
dp[0] = 1
for i in range(1, len(text) + 1):
    if text[i - 1] != "0":
        dp[i] += dp[i - 1]
    if i > 1 and text[i - 2] != "0" and int(text[i - 2:i]) <= 26:
        dp[i] += dp[i - 2]
print(dp[-1])`,
  },
  'dynamic-programming-14': {
    java: `public static void main(String[]a){int[]n={2,3,-2,4};int max=n[0],min=n[0],best=n[0];for(int i=1;i<n.length;i++){int x=n[i];if(x<0){int t=max;max=min;min=t;}max=Math.max(x,max*x);min=Math.min(x,min*x);best=Math.max(best,max);}System.out.println(best);}`,
    python: `nums = [2, 3, -2, 4]
maximum = minimum = answer = nums[0]
for value in nums[1:]:
    if value < 0:
        maximum, minimum = minimum, maximum
    maximum = max(value, maximum * value)
    minimum = min(value, minimum * value)
    answer = max(answer, maximum)
print(answer)`,
  },
  'dynamic-programming-15': {
    java: `public static void main(String[]a){int[]p={1,2,3,0,2};int hold=-p[0],sold=Integer.MIN_VALUE/2,rest=0;for(int i=1;i<p.length;i++){int old=hold;hold=Math.max(hold,rest-p[i]);rest=Math.max(rest,sold);sold=old+p[i];}System.out.println(Math.max(rest,sold));}`,
    python: `prices = [1, 2, 3, 0, 2]
hold, sold, rest = -prices[0], float("-inf"), 0
for price in prices[1:]:
    old_hold = hold
    hold = max(hold, rest - price)
    rest = max(rest, sold)
    sold = old_hold + price
print(max(rest, sold))`,
  },
};

function formatPython(code: string): string {
  const lines = code.split('\n');
  const output: string[] = [];
  const ifIndent: number[] = [];
  let indent = 0;
  let previousHeader = false;
  let inClass = false;
  let functionIndent = -1;
  let nestedFunctionIndent = -1;
  const rootAssignments =
    /^(heights|pacific|atlantic|nums|digits|candidates|text|board|grid|image|prices|piles|weights|matrix|equations|accounts|asteroids|values|tokens|begin|edges|times|root|queue|order|x,\s*y|a,\s*b|m,\s*n|rows,\s*cols|houses|coins|total|possible|target|parent|prerequisites|courses|steps|mapping|sticks|n,\s*edges|n,\s*source)\s*=/;
  for (const line of lines) {
    const raw = line.match(/^\s*/)?.[0].length ?? 0;
    const text = line.trim();
    if (!text) {
      output.push('');
      continue;
    }
    if (/^(else|elif|except|finally)\b/.test(text)) {
      const target = ifIndent.length ? ifIndent.pop()! : Math.max(0, indent - 4);
      indent = target;
    } else if (raw > 0) {
      indent = raw + 4;
    } else if (
      (/^print\(/.test(text) && !previousHeader) ||
      /^(from |import )/.test(text) ||
      /^(queue|order)\s*=/.test(text) ||
      (rootAssignments.test(text) &&
        ((functionIndent < 0 && indent === 0 && !previousHeader) ||
          (functionIndent >= 0 &&
            /^(root|board|nums|text|digits|matrix|grid|image|prices|accounts|equations|heights|asteroids|x,\s*y)\s*=/.test(
              text,
            ))))
    ) {
      indent = 0;
      functionIndent = -1;
      nestedFunctionIndent = -1;
      inClass = false;
    } else if (/^class /.test(text)) {
      indent = 0;
      inClass = true;
      functionIndent = -1;
      nestedFunctionIndent = -1;
    } else if (/^def __init__\(/.test(text) && inClass) {
      indent = 4;
      functionIndent = 4;
      nestedFunctionIndent = -1;
    } else if (/^def (visit|height|make|assign)\(/.test(text) && functionIndent >= 0 && !inClass) {
      indent = functionIndent + 4;
      nestedFunctionIndent = indent;
    } else if (/^(visit|height|make|assign)\(/.test(text) && functionIndent >= 0 && !inClass) {
      indent = functionIndent + 4;
      nestedFunctionIndent = -1;
    } else if (/^return make\(/.test(text) && functionIndent >= 0) {
      indent = functionIndent + 4;
      nestedFunctionIndent = -1;
    } else if (/^solve\(\)$/.test(text) && functionIndent < 0) {
      indent = 0;
    } else if (/^solve\(\)$/.test(text) && functionIndent >= 0) {
      indent = 0;
      functionIndent = -1;
      nestedFunctionIndent = -1;
    } else if (
      /^(levels\.append|minutes \+=|height\(root\)|visit\(\d|return make\()/.test(text) &&
      functionIndent < 0
    ) {
      indent = 4;
    } else if (/^def /.test(text)) {
      indent = 0;
      inClass = false;
      functionIndent = 0;
      nestedFunctionIndent = -1;
    } else if (previousHeader) {
      indent += 4;
    } else if (functionIndent >= 0) {
      indent = nestedFunctionIndent >= 0 ? nestedFunctionIndent + 4 : functionIndent + 4;
    } else if (/^return\b/.test(text)) {
      indent =
        nestedFunctionIndent >= 0 ? nestedFunctionIndent + 4 : Math.max(4, functionIndent + 4);
    } else if (/\+=/.test(text) && indent > 4) {
      indent = 4;
    }
    if (/^(if|elif)\b/.test(text)) ifIndent.push(indent);
    if (
      /^(if|for|while|def|class|else|elif|try|except|finally|with)\b/.test(text) &&
      text.endsWith(':')
    ) {
      previousHeader = true;
    } else {
      previousHeader = false;
    }
    output.push(`${' '.repeat(indent)}${text}`);
  }
  return output.join('\n');
}

function formatJava(code: string): string {
  const lines: string[] = [];
  let line = '';
  let indent = 1;
  let parentheses = 0;
  let quote = '';
  let escaped = false;
  const flush = () => {
    const text = line.trim();
    if (text) lines.push(`${'  '.repeat(indent)}${text}`);
    line = '';
  };

  for (const char of code) {
    if (quote) {
      line += char;
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = '';
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      line += char;
    } else if (char === '(') {
      parentheses++;
      line += char;
    } else if (char === ')') {
      parentheses--;
      line += char;
    } else if (char === '{') {
      line += ' {';
      flush();
      indent++;
    } else if (char === '}') {
      flush();
      indent = Math.max(1, indent - 1);
      line = '}';
      flush();
    } else if (char === ';' && parentheses === 0) {
      line += char;
      flush();
    } else if (char === '\n') {
      flush();
    } else {
      line += char;
    }
  }
  flush();
  return lines.join('\n');
}

const correctedPython: Record<string, string> = {
  'stacks-queues-1': `text = "({[]})"
stack = []
pairs = {")": "(", "]": "[", "}": "{"}
valid = True
for char in text:
    if char in pairs:
        if not stack or stack.pop() != pairs[char]:
            valid = False
            break
    else:
        stack.append(char)
print(valid and not stack)`,
  'stacks-queues-13': `parts = []
for part in "/a/./b/../../c/".split("/"):
    if part in ("", "."):
        continue
    if part == "..":
        if parts:
            parts.pop()
    else:
        parts.append(part)
print("/" + "/".join(parts))`,
  'stacks-queues-14': `digits, k = "1432219", 3
stack = []
for digit in digits:
    while k and stack and stack[-1] > digit:
        stack.pop()
        k -= 1
    stack.append(digit)
if k:
    stack = stack[:-k]
print("".join(stack).lstrip("0") or "0")`,
  'binary-search-11': `a, b = [1, 3], [2]
if len(a) > len(b):
    a, b = b, a
left, right = 0, len(a)
half = (len(a) + len(b) + 1) // 2
while left <= right:
    i = (left + right) // 2
    j = half - i
    if i < len(a) and b[j - 1] > a[i]:
        left = i + 1
    elif i > 0 and a[i - 1] > b[j]:
        right = i - 1
    else:
        low = max(a[i - 1] if i else float("-inf"), b[j - 1] if j else float("-inf"))
        high = min(a[i] if i < len(a) else float("inf"), b[j] if j < len(b) else float("inf"))
        if (len(a) + len(b)) % 2:
            print(float(low))
        else:
            print((low + high) / 2)
        break`,
  'graphs-6': `grid = [[2, 1, 1], [1, 1, 0], [0, 1, 1]]
queue, fresh = deque(), 0
for r in range(3):
    for c in range(3):
        if grid[r][c] == 2:
            queue.append((r, c))
        elif grid[r][c] == 1:
            fresh += 1
minutes = 0
while queue and fresh:
    for _ in range(len(queue)):
        row, col = queue.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            r, c = row + dr, col + dc
            if 0 <= r < 3 and 0 <= c < 3 and grid[r][c] == 1:
                grid[r][c] = 2
                fresh -= 1
                queue.append((r, c))
    minutes += 1
print(minutes if fresh == 0 else -1)`,
  'graphs-7': `heights = [[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]]
rows, cols = len(heights), len(heights[0])
def reach(starts):
    seen, queue = set(starts), deque(starts)
    while queue:
        r, c = queue.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            x, y = r + dr, c + dc
            if 0 <= x < rows and 0 <= y < cols and heights[x][y] >= heights[r][c] and (x, y) not in seen:
                seen.add((x, y))
                queue.append((x, y))
    return seen
pacific = reach([(r, 0) for r in range(rows)] + [(0, c) for c in range(cols)])
atlantic = reach([(r, cols - 1) for r in range(rows)] + [(rows - 1, c) for c in range(cols)])
print(sorted(pacific & atlantic))`,
  'graphs-8': `n, edges = 5, [[0, 1], [0, 2], [0, 3], [1, 4]]
parent = list(range(n))
def find(node):
    while parent[node] != node:
        parent[node] = parent[parent[node]]
        node = parent[node]
    return node
valid = len(edges) == n - 1
for left, right in edges:
    a, b = find(left), find(right)
    if a == b:
        valid = False
    else:
        parent[a] = b
print(valid)`,
  'graphs-9': `edges = [[1, 2], [1, 3], [2, 3]]
parent = list(range(4))
def find(node):
    if parent[node] != node:
        parent[node] = find(parent[node])
    return parent[node]
for left, right in edges:
    a, b = find(left), find(right)
    if a == b:
        print([left, right])
        break
    parent[a] = b`,
  'graphs-10': `n, source = 4, 2
edges = [[2, 1, 1], [2, 3, 1], [3, 4, 1]]
graph = [[] for _ in range(n + 1)]
for u, v, weight in edges:
    graph[u].append((v, weight))
distance = [float("inf")] * (n + 1)
distance[source] = 0
heap = [(0, source)]
while heap:
    cost, node = heapq.heappop(heap)
    if cost != distance[node]:
        continue
    for neighbor, weight in graph[node]:
        candidate = cost + weight
        if candidate < distance[neighbor]:
            distance[neighbor] = candidate
            heapq.heappush(heap, (candidate, neighbor))
print(max(distance[1:]) if all(x < float("inf") for x in distance[1:]) else -1)`,
  'graphs-11': `begin, end = "hit", "cog"
words = {"hot", "dot", "dog", "lot", "log", "cog"}
queue, seen, steps = deque([(begin, 1)]), {begin}, 0
while queue:
    word, steps = queue.popleft()
    if word == end:
        break
    for i in range(len(word)):
        for char in "abcdefghijklmnopqrstuvwxyz":
            nxt = word[:i] + char + word[i + 1:]
            if nxt in words and nxt not in seen:
                seen.add(nxt)
                queue.append((nxt, steps + 1))
print(steps if end in seen else 0)`,
  'graphs-12': `accounts = [["John", "a@mail", "b@mail"], ["John", "b@mail", "c@mail"], ["Mary", "m@mail"]]
parent = list(range(len(accounts)))
def find(node):
    if parent[node] != node:
        parent[node] = find(parent[node])
    return parent[node]
owner = {}
for i, account in enumerate(accounts):
    for email in account[1:]:
        if email in owner:
            parent[find(i)] = find(owner[email])
        else:
            owner[email] = i
groups = {}
for email, i in owner.items():
    groups.setdefault(find(i), set()).add(email)
print([[accounts[i][0]] + sorted(emails) for i, emails in sorted(groups.items())])`,
  'graphs-13': `grid = [[0, 1], [1, 0]]
n = len(grid)
queue = deque([(0, 0, 1)]) if grid[0][0] == 0 else deque()
seen = {(0, 0)} if grid[0][0] == 0 else set()
answer = -1
while queue:
    row, col, distance = queue.popleft()
    if (row, col) == (n - 1, n - 1):
        answer = distance
        break
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            r, c = row + dr, col + dc
            if 0 <= r < n and 0 <= c < n and grid[r][c] == 0 and (r, c) not in seen:
                seen.add((r, c))
                queue.append((r, c, distance + 1))
print(answer)`,
  'graphs-14': `board = [list("XXXX"), list("XOOX"), list("XXOX"), list("XOXX")]
rows, cols = len(board), len(board[0])
queue = deque()
for r in range(rows):
    for c in range(cols):
        if (r in (0, rows - 1) or c in (0, cols - 1)) and board[r][c] == "O":
            board[r][c] = "S"
            queue.append((r, c))
while queue:
    r, c = queue.popleft()
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        x, y = r + dr, c + dc
        if 0 <= x < rows and 0 <= y < cols and board[x][y] == "O":
            board[x][y] = "S"
            queue.append((x, y))
for r in range(rows):
    for c in range(cols):
        board[r][c] = "O" if board[r][c] == "S" else "X" if board[r][c] == "O" else board[r][c]
print(board)`,
  'graphs-15': `equations, values, queries = [["a", "b"], ["b", "c"]], [2.0, 3.0], [["a", "c"]]
graph = {}
for (left, right), value in zip(equations, values):
    graph.setdefault(left, {})[right] = value
    graph.setdefault(right, {})[left] = 1 / value
answers = []
for start, end in queries:
    queue, seen = deque([(start, 1.0)]), {start}
    result = -1.0
    if start in graph and end in graph:
        while queue:
            node, product = queue.popleft()
            if node == end:
                result = product
                break
            for neighbor, ratio in graph[node].items():
                if neighbor not in seen:
                    seen.add(neighbor)
                    queue.append((neighbor, product * ratio))
    answers.append(result)
print(answers)`,
  'backtracking-2': `nums = [1, 2, 2]
result = []
def visit(start, path):
    result.append(path[:])
    for index in range(start, len(nums)):
        if index > start and nums[index] == nums[index - 1]:
            continue
        visit(index + 1, path + [nums[index]])
visit(0, [])
print(result)`,
  'backtracking-3': `nums, result = [1, 2, 3], []
def visit(path, used):
    if len(path) == len(nums):
        result.append(path[:])
        return
    for i, value in enumerate(nums):
        if not used[i]:
            used[i] = True
            visit(path + [value], used)
            used[i] = False
visit([], [False] * len(nums))
print(result)`,
  'backtracking-4': `candidates, target, result = [2, 3, 6, 7], 7, []
def visit(start, remaining, path):
    if remaining == 0:
        result.append(path[:])
        return
    for i in range(start, len(candidates)):
        if candidates[i] > remaining:
            break
        visit(i, remaining - candidates[i], path + [candidates[i]])
visit(0, target, [])
print(result)`,
  'backtracking-5': `nums, target, result = sorted([10, 1, 2, 7, 6, 1, 5]), 8, []
def visit(start, remaining, path):
    if remaining == 0:
        result.append(path[:])
        return
    for i in range(start, len(nums)):
        if i > start and nums[i] == nums[i - 1]:
            continue
        if nums[i] > remaining:
            break
        visit(i + 1, remaining - nums[i], path + [nums[i]])
visit(0, target, [])
print(result)`,
  'backtracking-6': `digits = "23"
mapping = ["", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"]
result = []
def visit(index, path):
    if index == len(digits):
        result.append(path)
        return
    for char in mapping[int(digits[index])]:
        visit(index + 1, path + char)
if digits:
    visit(0, "")
print(result)`,
  'backtracking-7': `n, result = 3, []
def visit(opened, closed, path):
    if len(path) == 2 * n:
        result.append(path)
        return
    if opened < n:
        visit(opened + 1, closed, path + "(")
    if closed < opened:
        visit(opened, closed + 1, path + ")")
visit(0, 0, "")
print(result)`,
  'backtracking-9': `text, result = "aab", []
def visit(start, path):
    if start == len(text):
        result.append(path[:])
        return
    for end in range(start + 1, len(text) + 1):
        part = text[start:end]
        if part == part[::-1]:
            visit(end, path + [part])
visit(0, [])
print(result)`,
  'backtracking-10': `n, result = 4, []
def place(row, cols, diag1, diag2, board):
    if row == n:
        result.append(board[:])
        return
    for col in range(n):
        if col not in cols and row - col not in diag1 and row + col not in diag2:
            place(row + 1, cols | {col}, diag1 | {row - col}, diag2 | {row + col}, board + ["." * col + "Q" + "." * (n - col - 1)])
place(0, set(), set(), set(), [])
print(len(result))`,
  'backtracking-11': `text, result = "25525511135", []
def visit(index, parts):
    if len(parts) == 4:
        if index == len(text):
            result.append(".".join(parts))
        return
    for length in range(1, 4):
        piece = text[index:index + length]
        if len(piece) != length or (length > 1 and piece[0] == "0") or int(piece) > 255:
            continue
        visit(index + length, parts + [piece])
visit(0, [])
print(result)`,
  'backtracking-12': `result = []
def visit(start, count, remaining, path):
    if count == 0:
        if remaining == 0:
            result.append(path[:])
        return
    for digit in range(start, 10):
        if digit > remaining:
            break
        visit(digit + 1, count - 1, remaining - digit, path + [digit])
visit(1, 3, 9, [])
print(result)`,
  'dynamic-programming-10': `a, b = "horse", "ros"
dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(len(a) + 1):
    dp[i][0] = i
for j in range(len(b) + 1):
    dp[0][j] = j
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        dp[i][j] = dp[i - 1][j - 1] if a[i - 1] == b[j - 1] else 1 + min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1])
print(dp[-1][-1])`,
};

export function getProblemLanguageSolutionB(
  problemId: string,
  language: 'java' | 'python',
): string | undefined {
  const program = solutions[problemId];
  if (!program) return undefined;
  if (language === 'java') {
    const className = problemId
      .split('-')
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join('');
    const code = formatJava(program.java).replace(
      /public static void main\(String\[\]\s*[A-Za-z_$][\w$]*\)/,
      'public static void main(String[] args)',
    );
    return `import java.util.*;
public class ${className} {
${code}
}`;
  }

  const functionName = `solve_${problemId.replace(/-/g, '_')}`;
  const code = correctedPython[problemId] ?? formatPython(program.python);
  const body = code
    .split('\n')
    .map((line) => (line ? `    ${line}` : ''))
    .join('\n');
  return `from collections import deque
import heapq
import math

def ${functionName}():
${body}

${functionName}()`;
}
