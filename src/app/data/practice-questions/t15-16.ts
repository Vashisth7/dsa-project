import { PracticeTopicGroup } from './types';

export const TOPICS_15_16: PracticeTopicGroup[] = [
  {
    id: 'stack-queue',
    order: 15,
    title: 'Stack & Queue Basics (Intro)',
    icon: '▤',
    description: 'LIFO/FIFO implementations, expression parsing, min stack, and NGE.',
    questions: [
      {
        id: 'sq-1',
        title: 'Implement a stack using an array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Use a dynamic array/list where push appends to the end and pop removes from the end. Both ends give LIFO behavior in amortized O(1) time.',
        sampleInput: 'push(10), push(20), push(30), top(), pop(), top(), empty()',
        sampleOutput: 'Top: 30, Pop: 30, Top after pop: 20, Empty: false',
        timeComplexity: 'O(1) amortized push/pop/peek',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

class ArrayStack {
    vector<int> data;
public:
    void push(int x) { data.push_back(x); }
    int pop() {
        if (data.empty()) throw underflow_error("empty");
        int v = data.back();
        data.pop_back();
        return v;
    }
    int top() const {
        if (data.empty()) throw underflow_error("empty");
        return data.back();
    }
    bool empty() const { return data.empty(); }
};

int main() {
    ArrayStack st;
    st.push(10);
    st.push(20);
    st.push(30);
    cout << "Top: " << st.top() << endl;
    cout << "Pop: " << st.pop() << endl;
    cout << "Top after pop: " << st.top() << endl;
    cout << "Empty: " << boolalpha << st.empty() << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class ArrayStack {
        private final List<Integer> data = new ArrayList<>();

        public void push(int x) { data.add(x); }

        public int pop() {
            if (data.isEmpty()) throw new NoSuchElementException("empty");
            return data.remove(data.size() - 1);
        }

        public int top() {
            if (data.isEmpty()) throw new NoSuchElementException("empty");
            return data.get(data.size() - 1);
        }

        public boolean isEmpty() { return data.isEmpty(); }
    }

    public static void main(String[] args) {
        ArrayStack st = new ArrayStack();
        st.push(10);
        st.push(20);
        st.push(30);
        System.out.println("Top: " + st.top());
        System.out.println("Pop: " + st.pop());
        System.out.println("Top after pop: " + st.top());
        System.out.println("Empty: " + st.isEmpty());
    }
}`,
          python: `class ArrayStack:
    def __init__(self):
        self.data: list[int] = []

    def push(self, x: int) -> None:
        self.data.append(x)

    def pop(self) -> int:
        if not self.data:
            raise IndexError("empty")
        return self.data.pop()

    def top(self) -> int:
        if not self.data:
            raise IndexError("empty")
        return self.data[-1]

    def is_empty(self) -> bool:
        return not self.data


if __name__ == "__main__":
    st = ArrayStack()
    st.push(10)
    st.push(20)
    st.push(30)
    print("Top:", st.top())
    print("Pop:", st.pop())
    print("Top after pop:", st.top())
    print("Empty:", st.is_empty())`,
        },
      },
      {
        id: 'sq-2',
        title: 'Implement a stack using a linked list.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Treat the head of a singly linked list as the top of the stack. Inserting and deleting at the head run in strict O(1) time without resizing.',
        sampleInput: 'push(10), push(20), push(30), top(), pop(), top(), empty()',
        sampleOutput: 'Top: 30, Pop: 30, Top after pop: 20, Empty: false',
        timeComplexity: 'O(1) push/pop/peek',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <stdexcept>
using namespace std;

class LinkedStack {
    struct Node {
        int val;
        Node* next;
        Node(int v, Node* n) : val(v), next(n) {}
    };
    Node* head = nullptr;
public:
    ~LinkedStack() {
        while (head) {
            Node* old = head;
            head = head->next;
            delete old;
        }
    }
    void push(int x) { head = new Node(x, head); }
    int pop() {
        if (!head) throw underflow_error("empty");
        Node* old = head;
        int v = old->val;
        head = head->next;
        delete old;
        return v;
    }
    int top() const {
        if (!head) throw underflow_error("empty");
        return head->val;
    }
    bool empty() const { return !head; }
};

int main() {
    LinkedStack st;
    st.push(10);
    st.push(20);
    st.push(30);
    cout << "Top: " << st.top() << endl;
    cout << "Pop: " << st.pop() << endl;
    cout << "Top after pop: " << st.top() << endl;
    cout << "Empty: " << boolalpha << st.empty() << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class LinkedStack {
        static class Node {
            int val;
            Node next;
            Node(int v, Node n) { val = v; next = n; }
        }
        private Node head;

        public void push(int x) { head = new Node(x, head); }

        public int pop() {
            if (head == null) throw new NoSuchElementException("empty");
            int v = head.val;
            head = head.next;
            return v;
        }

        public int top() {
            if (head == null) throw new NoSuchElementException("empty");
            return head.val;
        }

        public boolean isEmpty() { return head == null; }
    }

    public static void main(String[] args) {
        LinkedStack st = new LinkedStack();
        st.push(10);
        st.push(20);
        st.push(30);
        System.out.println("Top: " + st.top());
        System.out.println("Pop: " + st.pop());
        System.out.println("Top after pop: " + st.top());
        System.out.println("Empty: " + st.isEmpty());
    }
}`,
          python: `class Node:
    def __init__(self, val: int, next=None):
        self.val = val
        self.next = next


class LinkedStack:
    def __init__(self):
        self.head = None

    def push(self, x: int) -> None:
        self.head = Node(x, self.head)

    def pop(self) -> int:
        if not self.head:
            raise IndexError("empty")
        val = self.head.val
        self.head = self.head.next
        return val

    def top(self) -> int:
        if not self.head:
            raise IndexError("empty")
        return self.head.val

    def is_empty(self) -> bool:
        return self.head is None


if __name__ == "__main__":
    st = LinkedStack()
    st.push(10)
    st.push(20)
    st.push(30)
    print("Top:", st.top())
    print("Pop:", st.pop())
    print("Top after pop:", st.top())
    print("Empty:", st.is_empty())`,
        },
      },
      {
        id: 'sq-3',
        title: 'Implement a queue using an array.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Maintain a backing array with front and rear indices so enqueue writes at rear and dequeue reads from front in O(1) without shifting elements.',
        sampleInput: 'cap = 3; enqueue(1, 2, 3), front(), dequeue(), enqueue(4), dequeue all',
        sampleOutput: 'Front: 1, Dequeue: 1, Remaining: [2, 3, 4]',
        timeComplexity: 'O(1) enqueue/dequeue',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

class ArrayQueue {
    vector<int> arr;
    int head = 0, tail = 0, count = 0;
public:
    explicit ArrayQueue(int cap) : arr(cap) {}
    void enqueue(int x) {
        if (count == (int)arr.size()) throw overflow_error("full");
        arr[tail] = x;
        tail = (tail + 1) % (int)arr.size();
        ++count;
    }
    int dequeue() {
        if (count == 0) throw underflow_error("empty");
        int v = arr[head];
        head = (head + 1) % (int)arr.size();
        --count;
        return v;
    }
    int front() const {
        if (count == 0) throw underflow_error("empty");
        return arr[head];
    }
    bool empty() const { return count == 0; }
};

int main() {
    ArrayQueue q(3);
    q.enqueue(1);
    q.enqueue(2);
    q.enqueue(3);
    cout << "Front: " << q.front() << endl;
    cout << "Dequeue: " << q.dequeue() << endl;
    q.enqueue(4);
    while (!q.empty()) {
        cout << q.dequeue() << " ";
    }
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class ArrayQueue {
        private final int[] arr;
        private int head = 0, tail = 0, count = 0;

        public ArrayQueue(int cap) { arr = new int[cap]; }

        public void enqueue(int x) {
            if (count == arr.length) throw new IllegalStateException("full");
            arr[tail] = x;
            tail = (tail + 1) % arr.length;
            count++;
        }

        public int dequeue() {
            if (count == 0) throw new NoSuchElementException("empty");
            int v = arr[head];
            head = (head + 1) % arr.length;
            count--;
            return v;
        }

        public int front() {
            if (count == 0) throw new NoSuchElementException("empty");
            return arr[head];
        }

        public boolean isEmpty() { return count == 0; }
    }

    public static void main(String[] args) {
        ArrayQueue q = new ArrayQueue(3);
        q.enqueue(1);
        q.enqueue(2);
        q.enqueue(3);
        System.out.println("Front: " + q.front());
        System.out.println("Dequeue: " + q.dequeue());
        q.enqueue(4);
        List<Integer> remaining = new ArrayList<>();
        while (!q.isEmpty()) {
            remaining.add(q.dequeue());
        }
        System.out.println("Remaining: " + remaining);
    }
}`,
          python: `class ArrayQueue:
    def __init__(self, cap: int):
        self.arr = [0] * cap
        self.head = 0
        self.tail = 0
        self.count = 0

    def enqueue(self, x: int) -> None:
        if self.count == len(self.arr):
            raise OverflowError("full")
        self.arr[self.tail] = x
        self.tail = (self.tail + 1) % len(self.arr)
        self.count += 1

    def dequeue(self) -> int:
        if self.count == 0:
            raise IndexError("empty")
        val = self.arr[self.head]
        self.head = (self.head + 1) % len(self.arr)
        self.count -= 1
        return val

    def front(self) -> int:
        if self.count == 0:
            raise IndexError("empty")
        return self.arr[self.head]

    def is_empty(self) -> bool:
        return self.count == 0


if __name__ == "__main__":
    q = ArrayQueue(3)
    q.enqueue(1)
    q.enqueue(2)
    q.enqueue(3)
    print("Front:", q.front())
    print("Dequeue:", q.dequeue())
    q.enqueue(4)
    remaining = []
    while not q.is_empty():
        remaining.append(q.dequeue())
    print("Remaining:", remaining)`,
        },
      },
      {
        id: 'sq-4',
        title: 'Implement a queue using two stacks.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Push new elements onto an input stack. On dequeue/peek, if the output stack is empty, pour all items from input into output to reverse their order into FIFO.',
        sampleInput: 'push(1), push(2), push(3), peek(), pop(), push(4), pop(), empty()',
        sampleOutput: 'Peek: 1, Pop: 1, Pop: 2, Empty: false',
        timeComplexity: 'O(1) amortized',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <stack>
#include <stdexcept>
using namespace std;

class MyQueue {
    stack<int> inSt, outSt;
    void shift() {
        if (outSt.empty()) {
            while (!inSt.empty()) {
                outSt.push(inSt.top());
                inSt.pop();
            }
        }
    }
public:
    void push(int x) { inSt.push(x); }
    int pop() {
        shift();
        if (outSt.empty()) throw underflow_error("empty");
        int v = outSt.top();
        outSt.pop();
        return v;
    }
    int peek() {
        shift();
        if (outSt.empty()) throw underflow_error("empty");
        return outSt.top();
    }
    bool empty() const { return inSt.empty() && outSt.empty(); }
};

int main() {
    MyQueue q;
    q.push(1);
    q.push(2);
    q.push(3);
    cout << "Peek: " << q.peek() << endl;
    cout << "Pop: " << q.pop() << endl;
    q.push(4);
    cout << "Pop: " << q.pop() << endl;
    cout << "Empty: " << boolalpha << q.empty() << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class MyQueue {
        private final Deque<Integer> inSt = new ArrayDeque<>();
        private final Deque<Integer> outSt = new ArrayDeque<>();

        private void shift() {
            if (outSt.isEmpty()) {
                while (!inSt.isEmpty()) outSt.push(inSt.pop());
            }
        }

        public void push(int x) { inSt.push(x); }

        public int pop() {
            shift();
            if (outSt.isEmpty()) throw new NoSuchElementException("empty");
            return outSt.pop();
        }

        public int peek() {
            shift();
            if (outSt.isEmpty()) throw new NoSuchElementException("empty");
            return outSt.peek();
        }

        public boolean empty() { return inSt.isEmpty() && outSt.isEmpty(); }
    }

    public static void main(String[] args) {
        MyQueue q = new MyQueue();
        q.push(1);
        q.push(2);
        q.push(3);
        System.out.println("Peek: " + q.peek());
        System.out.println("Pop: " + q.pop());
        q.push(4);
        System.out.println("Pop: " + q.pop());
        System.out.println("Empty: " + q.empty());
    }
}`,
          python: `class MyQueue:
    def __init__(self):
        self.in_st: list[int] = []
        self.out_st: list[int] = []

    def _shift(self) -> None:
        if not self.out_st:
            while self.in_st:
                self.out_st.append(self.in_st.pop())

    def push(self, x: int) -> None:
        self.in_st.append(x)

    def pop(self) -> int:
        self._shift()
        if not self.out_st:
            raise IndexError("empty")
        return self.out_st.pop()

    def peek(self) -> int:
        self._shift()
        if not self.out_st:
            raise IndexError("empty")
        return self.out_st[-1]

    def empty(self) -> bool:
        return not self.in_st and not self.out_st


if __name__ == "__main__":
    q = MyQueue()
    q.push(1)
    q.push(2)
    q.push(3)
    print("Peek:", q.peek())
    print("Pop:", q.pop())
    q.push(4)
    print("Pop:", q.pop())
    print("Empty:", q.empty())`,
        },
      },
      {
        id: 'sq-5',
        title: 'Check for balanced parentheses using a stack.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Push opening brackets onto a stack. For each closing bracket, verify the stack is non-empty and its top matches the corresponding opening bracket; at the end the stack must be empty.',
        sampleInput: 's1 = "{[()]}", s2 = "([)]"',
        sampleOutput: '{[()]} -> true, ([)] -> false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool isValid(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty()) return false;
            char top = st.top();
            st.pop();
            if ((c == ')' && top != '(') ||
                (c == ']' && top != '[') ||
                (c == '}' && top != '{')) return false;
        }
    }
    return st.empty();
}

int main() {
    string s1 = "{[()]}";
    string s2 = "([)]";
    cout << boolalpha << s1 << " -> " << isValid(s1) << endl;
    cout << boolalpha << s2 << " -> " << isValid(s2) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static boolean isValid(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') st.push(c);
            else {
                if (st.isEmpty()) return false;
                char top = st.pop();
                if ((c == ')' && top != '(') ||
                    (c == ']' && top != '[') ||
                    (c == '}' && top != '{')) return false;
            }
        }
        return st.isEmpty();
    }

    public static void main(String[] args) {
        String s1 = "{[()]}";
        String s2 = "([)]";
        System.out.println(s1 + " -> " + isValid(s1));
        System.out.println(s2 + " -> " + isValid(s2));
    }
}`,
          python: `def is_valid(s: str) -> bool:
    pairs = {')': '(', ']': '[', '}': '{'}
    st = []
    for c in s:
        if c in pairs.values():
            st.append(c)
        elif not st or st.pop() != pairs.get(c):
            return False
    return not st


if __name__ == "__main__":
    for expr in ("{[()]}", "([)]"):
        print(f"{expr} -> {is_valid(expr)}")`,
        },
      },
      {
        id: 'sq-6',
        title: 'Evaluate a postfix expression.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Scan tokens left to right: push numbers onto a stack, and when an operator appears, pop the right operand then the left operand, apply the operator, and push the result.',
        sampleInput: '["2", "1", "+", "3", "*"] and ["4", "13", "5", "/", "+"]',
        sampleOutput: '9 and 6',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <stack>
#include <string>
#include <vector>
using namespace std;

int evalRPN(const vector<string>& tokens) {
    stack<int> st;
    for (const string& t : tokens) {
        if (t == "+" || t == "-" || t == "*" || t == "/") {
            int b = st.top(); st.pop();
            int a = st.top(); st.pop();
            if (t == "+") st.push(a + b);
            else if (t == "-") st.push(a - b);
            else if (t == "*") st.push(a * b);
            else st.push(a / b);
        } else {
            st.push(stoi(t));
        }
    }
    return st.top();
}

int main() {
    vector<string> tokens = {"2", "1", "+", "3", "*"};
    cout << "Result: " << evalRPN(tokens) << endl;
    vector<string> tokens2 = {"4", "13", "5", "/", "+"};
    cout << "Result: " << evalRPN(tokens2) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int evalRPN(String[] tokens) {
        Deque<Integer> st = new ArrayDeque<>();
        for (String t : tokens) {
            switch (t) {
                case "+":
                    st.push(st.pop() + st.pop());
                    break;
                case "*":
                    st.push(st.pop() * st.pop());
                    break;
                case "-": {
                    int b = st.pop(), a = st.pop();
                    st.push(a - b);
                    break;
                }
                case "/": {
                    int b = st.pop(), a = st.pop();
                    st.push(a / b);
                    break;
                }
                default:
                    st.push(Integer.parseInt(t));
            }
        }
        return st.pop();
    }

    public static void main(String[] args) {
        String[] tokens = {"2", "1", "+", "3", "*"};
        System.out.println("Result: " + evalRPN(tokens));
        String[] tokens2 = {"4", "13", "5", "/", "+"};
        System.out.println("Result: " + evalRPN(tokens2));
    }
}`,
          python: `def eval_rpn(tokens: list[str]) -> int:
    st = []
    for t in tokens:
        if t in {"+", "-", "*", "/"}:
            b, a = st.pop(), st.pop()
            if t == "+":
                st.append(a + b)
            elif t == "-":
                st.append(a - b)
            elif t == "*":
                st.append(a * b)
            else:
                st.append(int(a / b))
        else:
            st.append(int(t))
    return st[0]


if __name__ == "__main__":
    print("Result:", eval_rpn(["2", "1", "+", "3", "*"]))
    print("Result:", eval_rpn(["4", "13", "5", "/", "+"]))`,
        },
      },
      {
        id: 'sq-7',
        title: 'Convert infix to postfix expression.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Use the shunting-yard algorithm: output operands immediately, push "(" to the operator stack, pop until "(" on ")", and for operators pop higher-or-equal precedence (strictly higher for right-associative "^") before pushing.',
        sampleInput: '"a+b*(c^d-e)^(f+g*h)-i"',
        sampleOutput: 'abcd^e-fgh*+^*+i-',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <cctype>
#include <iostream>
#include <stack>
#include <string>
using namespace std;

int prec(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

string infixToPostfix(const string& s) {
    stack<char> st;
    string out;
    for (char c : s) {
        if (isalnum(static_cast<unsigned char>(c))) out.push_back(c);
        else if (c == '(') st.push(c);
        else if (c == ')') {
            while (!st.empty() && st.top() != '(') { out.push_back(st.top()); st.pop(); }
            if (!st.empty()) st.pop();
        } else if (c != ' ') {
            while (!st.empty() && st.top() != '(' &&
                   (prec(st.top()) > prec(c) || (prec(st.top()) == prec(c) && c != '^'))) {
                out.push_back(st.top());
                st.pop();
            }
            st.push(c);
        }
    }
    while (!st.empty()) { out.push_back(st.top()); st.pop(); }
    return out;
}

int main() {
    string expr = "a+b*(c^d-e)^(f+g*h)-i";
    cout << "Infix:   " << expr << endl;
    cout << "Postfix: " << infixToPostfix(expr) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int prec(char op) {
        if (op == '^') return 3;
        if (op == '*' || op == '/') return 2;
        if (op == '+' || op == '-') return 1;
        return 0;
    }

    static String infixToPostfix(String s) {
        Deque<Character> st = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        for (char c : s.toCharArray()) {
            if (Character.isLetterOrDigit(c)) out.append(c);
            else if (c == '(') st.push(c);
            else if (c == ')') {
                while (!st.isEmpty() && st.peek() != '(') out.append(st.pop());
                if (!st.isEmpty()) st.pop();
            } else if (c != ' ') {
                while (!st.isEmpty() && st.peek() != '(' &&
                       (prec(st.peek()) > prec(c) || (prec(st.peek()) == prec(c) && c != '^'))) {
                    out.append(st.pop());
                }
                st.push(c);
            }
        }
        while (!st.isEmpty()) out.append(st.pop());
        return out.toString();
    }

    public static void main(String[] args) {
        String expr = "a+b*(c^d-e)^(f+g*h)-i";
        System.out.println("Infix:   " + expr);
        System.out.println("Postfix: " + infixToPostfix(expr));
    }
}`,
          python: `def infix_to_postfix(s: str) -> str:
    prec = {'^': 3, '*': 2, '/': 2, '+': 1, '-': 1}
    st, out = [], []
    for c in s:
        if c.isalnum():
            out.append(c)
        elif c == '(':
            st.append(c)
        elif c == ')':
            while st and st[-1] != '(':
                out.append(st.pop())
            if st:
                st.pop()
        elif c != ' ':
            while st and st[-1] != '(' and (
                prec[st[-1]] > prec[c] or (prec[st[-1]] == prec[c] and c != '^')
            ):
                out.append(st.pop())
            st.append(c)
    while st:
        out.append(st.pop())
    return ''.join(out)


if __name__ == "__main__":
    expr = "a+b*(c^d-e)^(f+g*h)-i"
    print("Infix:  ", expr)
    print("Postfix:", infix_to_postfix(expr))`,
        },
      },
      {
        id: 'sq-8',
        title: 'Implement a min stack (get minimum in O(1)).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Store each pushed value alongside the running minimum up to that element (or use a second stack tracking minimums). Every operation—push, pop, top, and getMin—runs in O(1).',
        sampleInput: 'push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()',
        sampleOutput: 'Min: -3, Top: 0, Min: -2',
        timeComplexity: 'O(1) all operations',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <stack>
#include <utility>
using namespace std;

class MinStack {
    stack<pair<int, int>> st; // {value, minSoFar}
public:
    void push(int val) {
        int mn = st.empty() ? val : min(val, st.top().second);
        st.push({val, mn});
    }
    void pop() { st.pop(); }
    int top() const { return st.top().first; }
    int getMin() const { return st.top().second; }
};

int main() {
    MinStack ms;
    ms.push(-2);
    ms.push(0);
    ms.push(-3);
    cout << "Min: " << ms.getMin() << endl;
    ms.pop();
    cout << "Top: " << ms.top() << endl;
    cout << "Min: " << ms.getMin() << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class MinStack {
        private final Deque<int[]> st = new ArrayDeque<>(); // [val, minSoFar]

        public void push(int val) {
            int mn = st.isEmpty() ? val : Math.min(val, st.peek()[1]);
            st.push(new int[]{val, mn});
        }

        public void pop() { st.pop(); }

        public int top() { return st.peek()[0]; }

        public int getMin() { return st.peek()[1]; }
    }

    public static void main(String[] args) {
        MinStack ms = new MinStack();
        ms.push(-2);
        ms.push(0);
        ms.push(-3);
        System.out.println("Min: " + ms.getMin());
        ms.pop();
        System.out.println("Top: " + ms.top());
        System.out.println("Min: " + ms.getMin());
    }
}`,
          python: `class MinStack:
    def __init__(self):
        self.st: list[tuple[int, int]] = []  # (val, min_so_far)

    def push(self, val: int) -> None:
        mn = val if not self.st else min(val, self.st[-1][1])
        self.st.append((val, mn))

    def pop(self) -> None:
        self.st.pop()

    def top(self) -> int:
        return self.st[-1][0]

    def get_min(self) -> int:
        return self.st[-1][1]


if __name__ == "__main__":
    ms = MinStack()
    ms.push(-2)
    ms.push(0)
    ms.push(-3)
    print("Min:", ms.get_min())
    ms.pop()
    print("Top:", ms.top())
    print("Min:", ms.get_min())`,
        },
      },
      {
        id: 'sq-9',
        title: 'Implement a circular queue.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Wrap head and tail pointers modulo capacity inside a fixed-size array, tracking count to distinguish empty from full cleanly.',
        sampleInput: 'cap = 3; enQueue(1, 2, 3, 4), Rear(), isFull(), deQueue(), enQueue(4), Front(), Rear()',
        sampleOutput: 'true, true, true, false, Rear: 3, Full: true, true, true, Front: 2, Rear: 4',
        timeComplexity: 'O(1) all operations',
        spaceComplexity: 'O(k)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

class MyCircularQueue {
    vector<int> buf;
    int head = 0, size = 0, cap;
public:
    explicit MyCircularQueue(int k) : buf(k), cap(k) {}
    bool enQueue(int val) {
        if (isFull()) return false;
        buf[(head + size) % cap] = val;
        ++size;
        return true;
    }
    bool deQueue() {
        if (isEmpty()) return false;
        head = (head + 1) % cap;
        --size;
        return true;
    }
    int Front() const { return isEmpty() ? -1 : buf[head]; }
    int Rear() const { return isEmpty() ? -1 : buf[(head + size - 1) % cap]; }
    bool isEmpty() const { return size == 0; }
    bool isFull() const { return size == cap; }
};

int main() {
    MyCircularQueue cq(3);
    cout << boolalpha;
    cout << "enQueue(1): " << cq.enQueue(1) << endl;
    cout << "enQueue(2): " << cq.enQueue(2) << endl;
    cout << "enQueue(3): " << cq.enQueue(3) << endl;
    cout << "enQueue(4): " << cq.enQueue(4) << endl;
    cout << "Rear: " << cq.Rear() << ", Full: " << cq.isFull() << endl;
    cout << "deQueue: " << cq.deQueue() << endl;
    cout << "enQueue(4): " << cq.enQueue(4) << endl;
    cout << "Front: " << cq.Front() << ", Rear: " << cq.Rear() << endl;
    return 0;
}`,
          java: `public class Main {
    static class MyCircularQueue {
        private final int[] buf;
        private int head = 0, size = 0;

        public MyCircularQueue(int k) { buf = new int[k]; }

        public boolean enQueue(int val) {
            if (isFull()) return false;
            buf[(head + size) % buf.length] = val;
            size++;
            return true;
        }

        public boolean deQueue() {
            if (isEmpty()) return false;
            head = (head + 1) % buf.length;
            size--;
            return true;
        }

        public int Front() { return isEmpty() ? -1 : buf[head]; }

        public int Rear() { return isEmpty() ? -1 : buf[(head + size - 1) % buf.length]; }

        public boolean isEmpty() { return size == 0; }

        public boolean isFull() { return size == buf.length; }
    }

    public static void main(String[] args) {
        MyCircularQueue cq = new MyCircularQueue(3);
        System.out.println("enQueue(1): " + cq.enQueue(1));
        System.out.println("enQueue(2): " + cq.enQueue(2));
        System.out.println("enQueue(3): " + cq.enQueue(3));
        System.out.println("enQueue(4): " + cq.enQueue(4));
        System.out.println("Rear: " + cq.Rear() + ", Full: " + cq.isFull());
        System.out.println("deQueue: " + cq.deQueue());
        System.out.println("enQueue(4): " + cq.enQueue(4));
        System.out.println("Front: " + cq.Front() + ", Rear: " + cq.Rear());
    }
}`,
          python: `class MyCircularQueue:
    def __init__(self, k: int):
        self.buf = [0] * k
        self.head = 0
        self.size = 0
        self.cap = k

    def en_queue(self, val: int) -> bool:
        if self.is_full():
            return False
        self.buf[(self.head + self.size) % self.cap] = val
        self.size += 1
        return True

    def de_queue(self) -> bool:
        if self.is_empty():
            return False
        self.head = (self.head + 1) % self.cap
        self.size -= 1
        return True

    def front(self) -> int:
        return -1 if self.is_empty() else self.buf[self.head]

    def rear(self) -> int:
        return -1 if self.is_empty() else self.buf[(self.head + self.size - 1) % self.cap]

    def is_empty(self) -> bool:
        return self.size == 0

    def is_full(self) -> bool:
        return self.size == self.cap


if __name__ == "__main__":
    cq = MyCircularQueue(3)
    print("en_queue(1):", cq.en_queue(1))
    print("en_queue(2):", cq.en_queue(2))
    print("en_queue(3):", cq.en_queue(3))
    print("en_queue(4):", cq.en_queue(4))
    print("Rear:", cq.rear(), "Full:", cq.is_full())
    print("de_queue:", cq.de_queue())
    print("en_queue(4):", cq.en_queue(4))
    print("Front:", cq.front(), "Rear:", cq.rear())`,
        },
      },
      {
        id: 'sq-10',
        title: 'Find the next greater element using a stack.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Maintain a monotonic decreasing stack of indices whose next greater element has not been seen yet. When the current value exceeds the element at the stack top, pop and record the current value as its answer.',
        sampleInput: '[2, 1, 2, 4, 3]',
        sampleOutput: '[4, 2, 4, -1, -1]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <stack>
#include <vector>
using namespace std;

vector<int> nextGreater(const vector<int>& nums) {
    vector<int> ans(nums.size(), -1);
    stack<int> st;
    for (int i = 0; i < (int)nums.size(); ++i) {
        while (!st.empty() && nums[i] > nums[st.top()]) {
            ans[st.top()] = nums[i];
            st.pop();
        }
        st.push(i);
    }
    return ans;
}

int main() {
    vector<int> nums = {2, 1, 2, 4, 3};
    vector<int> ans = nextGreater(nums);
    cout << "Next greater: ";
    for (int x : ans) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int[] nextGreater(int[] nums) {
        int[] ans = new int[nums.length];
        Arrays.fill(ans, -1);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < nums.length; i++) {
            while (!st.isEmpty() && nums[i] > nums[st.peek()]) {
                ans[st.pop()] = nums[i];
            }
            st.push(i);
        }
        return ans;
    }

    public static void main(String[] args) {
        int[] nums = {2, 1, 2, 4, 3};
        System.out.println("Next greater: " + Arrays.toString(nextGreater(nums)));
    }
}`,
          python: `def next_greater(nums: list[int]) -> list[int]:
    ans = [-1] * len(nums)
    st = []
    for i, x in enumerate(nums):
        while st and x > nums[st[-1]]:
            ans[st.pop()] = x
        st.append(i)
    return ans


if __name__ == "__main__":
    nums = [2, 1, 2, 4, 3]
    print("Next greater:", next_greater(nums))`,
        },
      },
    ],
  },
  {
    id: 'trees',
    order: 16,
    title: 'Tree Basics (Intro)',
    icon: '⑂',
    description: 'Binary tree traversals, height, balance, identity, and diameter.',
    questions: [
      {
        id: 'tree-1',
        title: 'What is a tree? Basic terminology (root, leaf, height, depth).',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'A tree is a connected acyclic hierarchical graph. The root has no parent, leaves have no children, depth is the edge count from root to a node, and height is the longest edge path from a node down to a leaf.',
        sampleInput: 'tree = [1, 2, 3] (root=1, left=2, right=3)',
        sampleOutput: 'Root (1) is leaf: false, Left (2) is leaf: true, Right (3) is leaf: true',
        timeComplexity: 'O(n) traversal',
        spaceComplexity: 'O(h)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int v) : val(v), left(nullptr), right(nullptr) {}
};

// Root: top node (depth 0). Leaf: left == nullptr && right == nullptr.
bool isLeaf(TreeNode* node) {
    return node && !node->left && !node->right;
}

int main() {
    TreeNode root(1);
    TreeNode left(2);
    TreeNode right(3);
    root.left = &left;
    root.right = &right;

    cout << boolalpha;
    cout << "Root (" << root.val << ") is leaf: " << isLeaf(&root) << endl;
    cout << "Left (" << left.val << ") is leaf: " << isLeaf(&left) << endl;
    cout << "Right (" << right.val << ") is leaf: " << isLeaf(&right) << endl;
    return 0;
}`,
          java: `public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
    }

    // Root: top node (depth 0). Leaf: left == null && right == null.
    static boolean isLeaf(TreeNode node) {
        return node != null && node.left == null && node.right == null;
    }

    public static void main(String[] args) {
        TreeNode root = new TreeNode(1);
        root.left = new TreeNode(2);
        root.right = new TreeNode(3);

        System.out.println("Root (" + root.val + ") is leaf: " + isLeaf(root));
        System.out.println("Left (" + root.left.val + ") is leaf: " + isLeaf(root.left));
        System.out.println("Right (" + root.right.val + ") is leaf: " + isLeaf(root.right));
    }
}`,
          python: `class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


# Root: top node (depth 0). Leaf: no left or right child.
def is_leaf(node) -> bool:
    return node is not None and node.left is None and node.right is None


if __name__ == "__main__":
    root = TreeNode(1, TreeNode(2), TreeNode(3))
    print(f"Root ({root.val}) is leaf:", is_leaf(root))
    print(f"Left ({root.left.val}) is leaf:", is_leaf(root.left))
    print(f"Right ({root.right.val}) is leaf:", is_leaf(root.right))`,
        },
      },
      {
        id: 'tree-2',
        title: 'Implement a binary tree.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Each node holds a value plus left and right child references. Level-order insertion using a queue builds a complete binary tree cleanly.',
        sampleInput: 'insert(1, 2, 3, 4, 5)',
        sampleOutput: 'Level order: [1, 2, 3, 4, 5]',
        timeComplexity: 'O(n) insert',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <queue>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left = nullptr, *right = nullptr;
    explicit TreeNode(int v) : val(v) {}
};

class BinaryTree {
    void freeSubtree(TreeNode* node) {
        if (!node) return;
        freeSubtree(node->left);
        freeSubtree(node->right);
        delete node;
    }
public:
    TreeNode* root = nullptr;
    ~BinaryTree() { freeSubtree(root); }

    void insert(int val) {
        TreeNode* node = new TreeNode(val);
        if (!root) { root = node; return; }
        queue<TreeNode*> q;
        q.push(root);
        while (!q.empty()) {
            TreeNode* cur = q.front(); q.pop();
            if (!cur->left) { cur->left = node; return; }
            if (!cur->right) { cur->right = node; return; }
            q.push(cur->left);
            q.push(cur->right);
        }
    }

    void printLevelOrder() const {
        if (!root) return;
        queue<TreeNode*> q;
        q.push(root);
        while (!q.empty()) {
            TreeNode* cur = q.front(); q.pop();
            cout << cur->val << " ";
            if (cur->left) q.push(cur->left);
            if (cur->right) q.push(cur->right);
        }
        cout << endl;
    }
};

int main() {
    BinaryTree bt;
    int vals[] = {1, 2, 3, 4, 5};
    for (int v : vals) bt.insert(v);
    cout << "Level order: ";
    bt.printLevelOrder();
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class BinaryTree {
        static class TreeNode {
            int val;
            TreeNode left, right;
            TreeNode(int val) { this.val = val; }
        }

        TreeNode root;

        public void insert(int val) {
            TreeNode node = new TreeNode(val);
            if (root == null) { root = node; return; }
            Queue<TreeNode> q = new ArrayDeque<>();
            q.offer(root);
            while (!q.isEmpty()) {
                TreeNode cur = q.poll();
                if (cur.left == null) { cur.left = node; return; }
                if (cur.right == null) { cur.right = node; return; }
                q.offer(cur.left);
                q.offer(cur.right);
            }
        }

        public List<Integer> levelOrderValues() {
            List<Integer> out = new ArrayList<>();
            if (root == null) return out;
            Queue<TreeNode> q = new ArrayDeque<>();
            q.offer(root);
            while (!q.isEmpty()) {
                TreeNode cur = q.poll();
                out.add(cur.val);
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            return out;
        }
    }

    public static void main(String[] args) {
        BinaryTree bt = new BinaryTree();
        for (int v : new int[]{1, 2, 3, 4, 5}) bt.insert(v);
        System.out.println("Level order: " + bt.levelOrderValues());
    }
}`,
          python: `from collections import deque


class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class BinaryTree:
    def __init__(self):
        self.root = None

    def insert(self, val: int) -> None:
        node = TreeNode(val)
        if not self.root:
            self.root = node
            return
        q = deque([self.root])
        while q:
            cur = q.popleft()
            if not cur.left:
                cur.left = node
                return
            if not cur.right:
                cur.right = node
                return
            q.append(cur.left)
            q.append(cur.right)

    def level_order_values(self) -> list[int]:
        if not self.root:
            return []
        out, q = [], deque([self.root])
        while q:
            cur = q.popleft()
            out.append(cur.val)
            if cur.left:
                q.append(cur.left)
            if cur.right:
                q.append(cur.right)
        return out


if __name__ == "__main__":
    bt = BinaryTree()
    for v in (1, 2, 3, 4, 5):
        bt.insert(v)
    print("Level order:", bt.level_order_values())`,
        },
      },
      {
        id: 'tree-3',
        title: 'Traverse a binary tree (inorder, preorder, postorder).',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'All three DFS traversals differ only in when the current node is visited: Preorder (root, left, right), Inorder (left, root, right), and Postorder (left, right, root).',
        sampleInput: 'root = [1, 2, 3, 4, 5]',
        sampleOutput: 'Preorder: [1, 2, 4, 5, 3], Inorder: [4, 2, 5, 1, 3], Postorder: [4, 5, 2, 3, 1]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)',
        solutions: {
          cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

void preorder(TreeNode* root, vector<int>& out) {
    if (!root) return;
    out.push_back(root->val);
    preorder(root->left, out);
    preorder(root->right, out);
}

void inorder(TreeNode* root, vector<int>& out) {
    if (!root) return;
    inorder(root->left, out);
    out.push_back(root->val);
    inorder(root->right, out);
}

void postorder(TreeNode* root, vector<int>& out) {
    if (!root) return;
    postorder(root->left, out);
    postorder(root->right, out);
    out.push_back(root->val);
}

void printVec(const string& label, const vector<int>& v) {
    cout << label << ": ";
    for (int x : v) cout << x << " ";
    cout << endl;
}

int main() {
    TreeNode n4(4), n5(5), n2(2, &n4, &n5), n3(3), root(1, &n2, &n3);
    vector<int> pre, in, post;
    preorder(&root, pre);
    inorder(&root, in);
    postorder(&root, post);
    printVec("Preorder", pre);
    printVec("Inorder", in);
    printVec("Postorder", post);
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    static void preorder(TreeNode root, List<Integer> out) {
        if (root == null) return;
        out.add(root.val);
        preorder(root.left, out);
        preorder(root.right, out);
    }

    static void inorder(TreeNode root, List<Integer> out) {
        if (root == null) return;
        inorder(root.left, out);
        out.add(root.val);
        inorder(root.right, out);
    }

    static void postorder(TreeNode root, List<Integer> out) {
        if (root == null) return;
        postorder(root.left, out);
        postorder(root.right, out);
        out.add(root.val);
    }

    public static void main(String[] args) {
        TreeNode root = new TreeNode(
            1,
            new TreeNode(2, new TreeNode(4), new TreeNode(5)),
            new TreeNode(3)
        );
        List<Integer> pre = new ArrayList<>();
        List<Integer> in = new ArrayList<>();
        List<Integer> post = new ArrayList<>();
        preorder(root, pre);
        inorder(root, in);
        postorder(root, post);
        System.out.println("Preorder:  " + pre);
        System.out.println("Inorder:   " + in);
        System.out.println("Postorder: " + post);
    }
}`,
          python: `class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def preorder(root, out: list[int]) -> None:
    if not root:
        return
    out.append(root.val)
    preorder(root.left, out)
    preorder(root.right, out)


def inorder(root, out: list[int]) -> None:
    if not root:
        return
    inorder(root.left, out)
    out.append(root.val)
    inorder(root.right, out)


def postorder(root, out: list[int]) -> None:
    if not root:
        return
    postorder(root.left, out)
    postorder(root.right, out)
    out.append(root.val)


if __name__ == "__main__":
    root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
    pre, ino, post = [], [], []
    preorder(root, pre)
    inorder(root, ino)
    postorder(root, post)
    print("Preorder: ", pre)
    print("Inorder:  ", ino)
    print("Postorder:", post)`,
        },
      },
      {
        id: 'tree-4',
        title: 'Level order traversal (BFS).',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Use a queue starting with the root. At each step, process the current queue size as one level, enqueuing each node’s non-null children for the next level.',
        sampleInput: 'root = [1, 2, 3, 4, 5, null, 6]',
        sampleOutput: '[[1], [2, 3], [4, 5, 6]]',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(w)',
        solutions: {
          cpp: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> res;
    if (!root) return res;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = (int)q.size();
        vector<int> level;
        while (sz--) {
            TreeNode* cur = q.front(); q.pop();
            level.push_back(cur->val);
            if (cur->left) q.push(cur->left);
            if (cur->right) q.push(cur->right);
        }
        res.push_back(level);
    }
    return res;
}

int main() {
    TreeNode n4(4), n5(5), n6(6), n2(2, &n4, &n5), n3(3, nullptr, &n6), root(1, &n2, &n3);
    vector<vector<int>> levels = levelOrder(&root);
    for (size_t i = 0; i < levels.size(); ++i) {
        cout << "Level " << i << ": ";
        for (int x : levels[i]) cout << x << " ";
        cout << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    static List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int sz = q.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < sz; i++) {
                TreeNode cur = q.poll();
                level.add(cur.val);
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            res.add(level);
        }
        return res;
    }

    public static void main(String[] args) {
        TreeNode root = new TreeNode(
            1,
            new TreeNode(2, new TreeNode(4), new TreeNode(5)),
            new TreeNode(3, null, new TreeNode(6))
        );
        System.out.println("Levels: " + levelOrder(root));
    }
}`,
          python: `from collections import deque


class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def level_order(root) -> list[list[int]]:
    if not root:
        return []
    res, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            cur = q.popleft()
            level.append(cur.val)
            if cur.left:
                q.append(cur.left)
            if cur.right:
                q.append(cur.right)
        res.append(level)
    return res


if __name__ == "__main__":
    root = TreeNode(
        1,
        TreeNode(2, TreeNode(4), TreeNode(5)),
        TreeNode(3, None, TreeNode(6)),
    )
    print("Levels:", level_order(root))`,
        },
      },
      {
        id: 'tree-5',
        title: 'Find the height of a binary tree.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Recursively compute the height of both subtrees and return 1 + max(left, right), using 0 as the base case for a null node (node-count height convention).',
        sampleInput: 'root = [1, 2, 3, 4]',
        sampleOutput: 'Height (nodes): 3',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}

int main() {
    TreeNode n4(4), n2(2, &n4, nullptr), n3(3), root(1, &n2, &n3);
    cout << "Height (nodes): " << maxDepth(&root) << endl;
    return 0;
}`,
          java: `public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    static int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }

    public static void main(String[] args) {
        TreeNode root = new TreeNode(
            1,
            new TreeNode(2, new TreeNode(4), null),
            new TreeNode(3)
        );
        System.out.println("Height (nodes): " + maxDepth(root));
    }
}`,
          python: `class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def max_depth(root) -> int:
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))


if __name__ == "__main__":
    root = TreeNode(1, TreeNode(2, TreeNode(4)), TreeNode(3))
    print("Height (nodes):", max_depth(root))`,
        },
      },
      {
        id: 'tree-6',
        title: 'Count the number of nodes in a binary tree.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'A null node contributes 0; any non-null node contributes 1 plus the counts of its left and right subtrees.',
        sampleInput: 'root = [1, 2, 3, 4, 5]',
        sampleOutput: 'Node count: 5',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

int countNodes(TreeNode* root) {
    if (!root) return 0;
    return 1 + countNodes(root->left) + countNodes(root->right);
}

int main() {
    TreeNode n4(4), n5(5), n2(2, &n4, &n5), n3(3), root(1, &n2, &n3);
    cout << "Node count: " << countNodes(&root) << endl;
    return 0;
}`,
          java: `public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    static int countNodes(TreeNode root) {
        if (root == null) return 0;
        return 1 + countNodes(root.left) + countNodes(root.right);
    }

    public static void main(String[] args) {
        TreeNode root = new TreeNode(
            1,
            new TreeNode(2, new TreeNode(4), new TreeNode(5)),
            new TreeNode(3)
        );
        System.out.println("Node count: " + countNodes(root));
    }
}`,
          python: `class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def count_nodes(root) -> int:
    if not root:
        return 0
    return 1 + count_nodes(root.left) + count_nodes(root.right)


if __name__ == "__main__":
    root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
    print("Node count:", count_nodes(root))`,
        },
      },
      {
        id: 'tree-7',
        title: 'Check if a binary tree is balanced.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Return subtree height bottom-up, using -1 as a sentinel as soon as any node’s left and right heights differ by more than 1 to avoid redundant height recomputation.',
        sampleInput: 'balanced = [1, 2, 3, 4], unbalanced = [1, 2, null, 3]',
        sampleOutput: 'Balanced tree: true, Unbalanced tree: false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)',
        solutions: {
          cpp: `#include <algorithm>
#include <cstdlib>
#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

int heightOrUnbalanced(TreeNode* node) {
    if (!node) return 0;
    int lh = heightOrUnbalanced(node->left);
    if (lh == -1) return -1;
    int rh = heightOrUnbalanced(node->right);
    if (rh == -1 || abs(lh - rh) > 1) return -1;
    return 1 + max(lh, rh);
}

bool isBalanced(TreeNode* root) {
    return heightOrUnbalanced(root) != -1;
}

int main() {
    TreeNode n4(4), n2(2, &n4, nullptr), n3(3), balanced(1, &n2, &n3);
    TreeNode u3(3), u2(2, &u3, nullptr), unbalanced(1, &u2, nullptr);
    cout << boolalpha;
    cout << "Balanced tree:   " << isBalanced(&balanced) << endl;
    cout << "Unbalanced tree: " << isBalanced(&unbalanced) << endl;
    return 0;
}`,
          java: `public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    static int heightOrUnbalanced(TreeNode node) {
        if (node == null) return 0;
        int lh = heightOrUnbalanced(node.left);
        if (lh == -1) return -1;
        int rh = heightOrUnbalanced(node.right);
        if (rh == -1 || Math.abs(lh - rh) > 1) return -1;
        return 1 + Math.max(lh, rh);
    }

    static boolean isBalanced(TreeNode root) {
        return heightOrUnbalanced(root) != -1;
    }

    public static void main(String[] args) {
        TreeNode balanced = new TreeNode(
            1,
            new TreeNode(2, new TreeNode(4), null),
            new TreeNode(3)
        );
        TreeNode unbalanced = new TreeNode(
            1,
            new TreeNode(2, new TreeNode(3), null),
            null
        );
        System.out.println("Balanced tree:   " + isBalanced(balanced));
        System.out.println("Unbalanced tree: " + isBalanced(unbalanced));
    }
}`,
          python: `class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def is_balanced(root) -> bool:
    def dfs(node) -> int:
        if not node:
            return 0
        lh = dfs(node.left)
        if lh == -1:
            return -1
        rh = dfs(node.right)
        if rh == -1 or abs(lh - rh) > 1:
            return -1
        return 1 + max(lh, rh)

    return dfs(root) != -1


if __name__ == "__main__":
    balanced = TreeNode(1, TreeNode(2, TreeNode(4)), TreeNode(3))
    unbalanced = TreeNode(1, TreeNode(2, TreeNode(3)))
    print("Balanced tree:  ", is_balanced(balanced))
    print("Unbalanced tree:", is_balanced(unbalanced))`,
        },
      },
      {
        id: 'tree-8',
        title: 'Find the maximum/minimum element in a binary tree.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Since a general binary tree has no ordering invariant, visit every node recursively and combine the current value with the left and right extrema.',
        sampleInput: 'root = [9, -4, 15, 7, 2]',
        sampleOutput: 'Max: 15, Min: -4',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)',
        solutions: {
          cpp: `#include <algorithm>
#include <climits>
#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

int findMax(TreeNode* root) {
    if (!root) return INT_MIN;
    return max(root->val, max(findMax(root->left), findMax(root->right)));
}

int findMin(TreeNode* root) {
    if (!root) return INT_MAX;
    return min(root->val, min(findMin(root->left), findMin(root->right)));
}

int main() {
    TreeNode n1(7), n2(2), n3(15), n4(-4, &n1, &n2), root(9, &n4, &n3);
    cout << "Max: " << findMax(&root) << endl;
    cout << "Min: " << findMin(&root) << endl;
    return 0;
}`,
          java: `public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    static int findMax(TreeNode root) {
        if (root == null) return Integer.MIN_VALUE;
        return Math.max(root.val, Math.max(findMax(root.left), findMax(root.right)));
    }

    static int findMin(TreeNode root) {
        if (root == null) return Integer.MAX_VALUE;
        return Math.min(root.val, Math.min(findMin(root.left), findMin(root.right)));
    }

    public static void main(String[] args) {
        TreeNode root = new TreeNode(
            9,
            new TreeNode(-4, new TreeNode(7), new TreeNode(2)),
            new TreeNode(15)
        );
        System.out.println("Max: " + findMax(root));
        System.out.println("Min: " + findMin(root));
    }
}`,
          python: `class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def find_max(root) -> float:
    if not root:
        return float('-inf')
    return max(root.val, find_max(root.left), find_max(root.right))


def find_min(root) -> float:
    if not root:
        return float('inf')
    return min(root.val, find_min(root.left), find_min(root.right))


if __name__ == "__main__":
    root = TreeNode(9, TreeNode(-4, TreeNode(7), TreeNode(2)), TreeNode(15))
    print("Max:", find_max(root))
    print("Min:", find_min(root))`,
        },
      },
      {
        id: 'tree-9',
        title: 'Check if two trees are identical.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Two trees are identical if both are null, or both are non-null with equal values and recursively identical left and right subtrees.',
        sampleInput: 'a = [1, 2, 3], b = [1, 2, 3], c = [1, 2]',
        sampleOutput: 'a == b: true, a == c: false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

bool isSameTree(TreeNode* p, TreeNode* q) {
    if (!p && !q) return true;
    if (!p || !q || p->val != q->val) return false;
    return isSameTree(p->left, q->left) && isSameTree(p->right, q->right);
}

int main() {
    TreeNode a2(2), a3(3), a1(1, &a2, &a3);
    TreeNode b2(2), b3(3), b1(1, &b2, &b3);
    TreeNode c2(2), c1(1, &c2, nullptr);
    cout << boolalpha;
    cout << "a == b: " << isSameTree(&a1, &b1) << endl;
    cout << "a == c: " << isSameTree(&a1, &c1) << endl;
    return 0;
}`,
          java: `public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    static boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) return true;
        if (p == null || q == null || p.val != q.val) return false;
        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
    }

    public static void main(String[] args) {
        TreeNode a = new TreeNode(1, new TreeNode(2), new TreeNode(3));
        TreeNode b = new TreeNode(1, new TreeNode(2), new TreeNode(3));
        TreeNode c = new TreeNode(1, new TreeNode(2), null);
        System.out.println("a == b: " + isSameTree(a, b));
        System.out.println("a == c: " + isSameTree(a, c));
    }
}`,
          python: `class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def is_same_tree(p, q) -> bool:
    if not p and not q:
        return True
    if not p or not q or p.val != q.val:
        return False
    return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)


if __name__ == "__main__":
    a = TreeNode(1, TreeNode(2), TreeNode(3))
    b = TreeNode(1, TreeNode(2), TreeNode(3))
    c = TreeNode(1, TreeNode(2))
    print("a == b:", is_same_tree(a, b))
    print("a == c:", is_same_tree(a, c))`,
        },
      },
      {
        id: 'tree-10',
        title: 'Find the diameter of a binary tree.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'The longest path through a node (in edges) is leftHeight + rightHeight. Compute subtree heights bottom-up while tracking the global maximum sum.',
        sampleInput: 'root = [1, 2, 3, 4, 5]',
        sampleOutput: 'Diameter (edges): 3',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

int height(TreeNode* node, int& best) {
    if (!node) return 0;
    int lh = height(node->left, best);
    int rh = height(node->right, best);
    best = max(best, lh + rh);
    return 1 + max(lh, rh);
}

int diameterOfBinaryTree(TreeNode* root) {
    int best = 0;
    height(root, best);
    return best;
}

int main() {
    TreeNode n4(4), n5(5), n2(2, &n4, &n5), n3(3), root(1, &n2, &n3);
    cout << "Diameter (edges): " << diameterOfBinaryTree(&root) << endl;
    return 0;
}`,
          java: `public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    static int best = 0;

    static int diameterOfBinaryTree(TreeNode root) {
        best = 0;
        height(root);
        return best;
    }

    private static int height(TreeNode node) {
        if (node == null) return 0;
        int lh = height(node.left);
        int rh = height(node.right);
        best = Math.max(best, lh + rh);
        return 1 + Math.max(lh, rh);
    }

    public static void main(String[] args) {
        TreeNode root = new TreeNode(
            1,
            new TreeNode(2, new TreeNode(4), new TreeNode(5)),
            new TreeNode(3)
        );
        System.out.println("Diameter (edges): " + diameterOfBinaryTree(root));
    }
}`,
          python: `class TreeNode:
    def __init__(self, val: int, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def diameter_of_binary_tree(root) -> int:
    best = 0

    def dfs(node) -> int:
        nonlocal best
        if not node:
            return 0
        lh = dfs(node.left)
        rh = dfs(node.right)
        best = max(best, lh + rh)
        return 1 + max(lh, rh)

    dfs(root)
    return best


if __name__ == "__main__":
    root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
    print("Diameter (edges):", diameter_of_binary_tree(root))`,
        },
      },
    ],
  },
];
