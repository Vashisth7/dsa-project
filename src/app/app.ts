import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  inject,
  computed,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Problem, TOPICS, Topic, WorkedExample } from './dsa-data';
import { addCodeLineExplanations } from './problem-solutions';
import { getProblemLanguageSolutionById } from './problem-language-solutions';
import { CPP_COURSE_VIDEO_IDS, JAVA_COURSE_VIDEO_IDS } from './learning-course-videos';
import { CodeExplanationComponent } from './code-explanation.component';
import { MemoryWalkthroughComponent } from './memory-walkthrough.component';

type LearningCourseId = 'cpp' | 'java' | 'python';

interface LearningCourse {
  title: string;
  provider: string;
  description: string;
  videoIds: readonly string[];
  playlistId?: string;
}

interface CourseChapter {
  title: string;
  lessons: string[];
}

const CPP_COURSE_CHAPTERS: CourseChapter[] = [
  {
    title: 'C++ Basics & Logic Building',
    lessons: [
      'Lecture 1: Flowchart & Pseudocode + Installation',
      'Lecture 2: Variable, Data Types & Operators',
      'Lecture 3: Conditional Statements & Loops',
      'Lecture 4: Patterns',
      'Lecture 5: Functions',
      'Binary Number System',
      'Bitwise Operators, Data Type Modifiers & more',
      'Time & Space Complexity',
    ],
  },
  {
    title: 'Arrays, Vectors & Pointers',
    lessons: [
      'Array Data Structure - Part 1',
      'Vectors in C++ | Arrays Part 2',
      "Kadane's Algorithm | Maximum Subarray Sum",
      "Majority Element | Moore's Voting Algorithm",
      'Buy and Sell Stock Problem and Pow(X,N)',
      'Container with Most Water Problem',
      'Product of Array Except Self',
      'Pointers in C++',
    ],
  },
  {
    title: 'Searching & Sorting',
    lessons: [
      'Binary Search Algorithm',
      'Search in Rotated Sorted Array',
      'Peak Index in Mountain Array',
      'Book Allocation or Allocate Books Problem',
      "Painter's Partition Problem",
      'Aggressive Cows Problem',
      'Sorting Algorithms | Bubble, Selection & Insertion Sort',
      "Sort an Array of 0s, 1s & 2s | DNF Sorting",
      'Merge Sort Algorithm',
      'Quick Sort Algorithm',
    ],
  },
  {
    title: 'Strings, 2D Arrays & Hashing',
    lessons: [
      'Strings & Character Arrays in C++ - Part 1',
      'Valid Palindrome & Remove all Occurrences | Strings Part 2',
      'Permutation in String | Strings Part 3',
      'Reverse Words in String | Strings Part 4',
      'String Compression problem',
      'Maths for DSA - One Shot',
      '2D Arrays in C++ | Part 1',
      'Search a 2D Matrix - Variation I & II',
      'Spiral Matrix',
      'Two Sum | Hashing Problems',
      '3 Sum | Brute, Better & Optimized',
      '4 Sum Problem',
      'Subarray Sum Equals K',
    ],
  },
  {
    title: 'Recursion & Backtracking',
    lessons: [
      'Recursion Tutorial - Basics to Advanced | Part 1',
      'Recursion Part 2: Fibonacci, Binary Search, Sorted Array',
      'Recursion Part 3: Backtracking | Print all Subsets',
      'Permutations of an Array/String',
      'N-Queens Problem',
      'Sudoku Solver Problem',
      'Rat in a Maze Problem',
      'Combination Sum Problem',
      'Palindrome Partitioning Problem',
      'Count Inversions Problem',
    ],
  },
  {
    title: 'Linked Lists',
    lessons: [
      'Introduction to Linked List',
      'Reverse a Linked List',
      'Middle of a Linked List',
      'Detect & Remove Cycle in Linked List',
      'Merge Two Sorted Lists',
      'Copy List with Random Pointer',
      'Doubly Linked List Tutorial',
      'Circular Linked List',
      'Flatten a Doubly Linked List',
      'Reverse Nodes in K-Group',
      'Swap Nodes in Pairs',
    ],
  },
  {
    title: 'Stacks & Queues',
    lessons: [
      'Introduction to STACKS',
      'Valid Parentheses',
      'Stock Span Problem',
      'Next Greater Element',
      'Previous Smaller Element',
      'Design a Min Stack',
      'Largest Rectangle in Histogram',
      'Next Greater Element - II',
      'Trapping Rainwater Problem',
      'The Celebrity Problem',
      'Implement LRU Cache',
      'Circular Queue in Data Structure',
      'Implement Queue using Stack & Stack using Queue',
      'First Unique Character in String',
      'Sliding Window Maximum',
      'Gas Station | Greedy Approach',
    ],
  },
  {
    title: 'Trees & Binary Search Trees (BST)',
    lessons: [
      'Binary Trees in Data Structures | Tree Traversal',
      'Height of a Binary Tree | Count of Nodes',
      'Identical Tree (same tree) | Subtree of another Tree',
      'Diameter of Binary Tree',
      'Top View of a Binary Tree',
      'Kth Level of a Binary Tree',
      'Lowest Common Ancestor in Binary Tree',
      'Build Tree from Preorder & Inorder',
      'Transform to Sum Tree',
      'Binary Tree Paths',
      'Maximum Width of Binary Tree',
      'Morris Inorder Traversal',
      'Flatten Binary Tree to Linked List',
      'Binary Search Trees (BSTs)',
      'Sorted Array to Balanced BST',
      'Validate Binary Search Tree',
      'Kth Smallest in BST',
      'Lowest Common Ancestor in BST',
    ],
  },
  {
    title: 'Other Advanced Topics',
    lessons: [
      'OOPs Tutorial in One Shot',
      'C++ STL Complete Tutorial',
      'KNIGHTS TOUR Problem - Backtracking',
    ],
  },
];

const JAVA_COURSE_CHAPTERS: CourseChapter[] = [
  {
    title: 'Basics and Getting Started',
    lessons: [
      'Lecture 1: Intro to Programming & Flowcharts',
      'Lecture 2: Write Your First Program in C++',
      'Lecture 3: If-Else, While loop & Lots of Patterns (Part-1)',
      'Lecture 4: Solving Pattern Questions (Part-2)',
      'Lecture 5: Bitwise Operators, For Loops, Operator Precedence & Variable Scoping',
      'Lecture 6: Binary & Decimal Number System',
      'Lecture 7: LeetCode Problem Solving Session',
      'Lecture 8: Switch Statement & Functions',
      'Lecture 9: Introduction to Arrays in C++',
      'Lecture 10: Solving LeetCode/CodeStudio Questions [Arrays]',
      'Lecture 11: Time & Space Complexity || How to avoid Time Limit Exceeded [TLE]',
    ],
  },
  {
    title: 'Searching and Sorting',
    lessons: [
      'Lecture 12: Binary Search Explained in 1 Video [Theory + Code]',
      'Lecture 13: Binary Search Interview Questions [Google, Amazon, Microsoft] || ProblemSet - 1',
      'Lecture 14: Binary Search Interview Questions [Google, Amazon, Microsoft] || ProblemSet - 2',
      'Lecture 15: Book Allocation Problem || Aggressive Cows Problem || Binary Search Advanced Problems',
      'Lecture 16: Selection Sort [Theory + Code] || C++ Placement Series',
      'Lecture 17: BUBBLE SORT in 1 Video [Theory + Optimised Code] || Best/Worst Case Complexity',
      'Lecture 18: INSERTION SORT in 1 Video [Theory + Code] || Best/Worst Case Complexity',
      'Lecture 19: C++ STL in 1 Video (Re-Uploaded)',
    ],
  },
  {
    title: 'Strings, 2D Arrays, and Mathematics',
    lessons: [
      'Lecture 22: All about Char Arrays, Strings & solving LeetCode Questions',
      'Lecture 23: Introduction to 2D Arrays in C++ || LeetCode Questions',
      'Lecture 24: Basic Maths for DSA || Sieve || Modular Arithmetics || Euclid\'s Algorithm',
    ],
  },
  {
    title: 'Pointers and Memory Management',
    lessons: [
      'Lecture 25: Pointers in C++ || Part-1 || DSA Placement Course - Love Babbar',
      'Lecture 26: Pointers in C++ || Part-2 || DSA Placement Course - Love Babbar',
      'Lecture 27: Double Pointers in C++ || Pointers Practice MCQs',
      'Lecture 28: Reference Variable | Static vs Dynamic Memory | Part-1',
      'Lecture 29: Dynamic Memory Allocation of 2D Arrays',
      'Lecture 30: Macros, Global Variables, Inline Functions & Default Args',
    ],
  },
  {
    title: 'Recursion and Backtracking',
    lessons: [
      'Lecture 31: Learning Recursion the Best Way! | 10 Day Recursion Challenge',
      'Lecture 32: Understanding Recursion the easiest way || Day-2 || 10 Day Recursion Challenge',
      'Lecture 33: Recursion and Binary Search | Day-3 | 10 Days Recursion Challenge',
      'Lecture 34: Recursion with Strings | Day-4 | 10 Day Recursion Challenge',
      'Lecture 35: Merge Sort using Recursion | Day-5 | 10 Day Recursion Challenge',
      'Lecture 36: Quick Sort using Recursion | Day-6 | 10 Day Recursion Challenge',
      'Lecture 37: Recursion - Subsets / Subsequences of String [Theory + Code]',
      'Lecture 38: Phone Keypad Problem Recursion || C++ Placement Course',
      'Lecture 39: Permutations of a String || C++ Placement Course',
      'Lecture 40: Rat in a Maze Problem || C++ Placement Course 2022',
      'Lecture 41: Time & Space Complexity of Recursive Algorithms || C++ Placement Course',
    ],
  },
  {
    title: 'Object-Oriented Programming (OOP)',
    lessons: [
      'Lecture 42: OOPs Concepts in C++ || Part-1',
      'Lecture 43: 4 Pillars of OOPs Concept - Inheritance, Polymorphism, Encapsulation & Abstraction',
    ],
  },
  {
    title: 'Linked Lists',
    lessons: [
      'Lecture 44: Linked List & its types - Singly, Doubly, Circular etc.',
      'Lecture 45: Linked List Questions: Reverse LL and find Middle of LL',
      'Lecture 46: Linked List Questions: Reverse LL in "K group" && Check LL is Circular or not',
      'Lecture 47: Detect & Remove Loop in Linked List [Approach Discussion + Optimised Implementation]',
      'Lecture 48: Remove Duplicates from a Sorted/UnSorted Linked List',
      'Lecture 49: Merge 2 Sorted Linked Lists || Sort 0s, 1s and 2s in Linked List',
      'Lecture 50: Check Palindrome in Linked List || C++ Placement Course',
      'Lecture 51: Add 2 Numbers represented by Linked Lists || C++ Placement Course',
      'Lecture 52: Clone a Linked List with Random Pointers || C++ Placement Course',
    ],
  },
  {
    title: 'Stacks and Queues',
    lessons: [
      'Lecture 54: Stack & its Implementation',
      'Lecture 55: Stack Questions',
      'Lecture 56: Stacks Questions',
      'Lecture 57: Stack - Celebrity Problem && Max Rectangle in Binary Matrix with all 1\'s',
      'Lecture 58: "N" Stacks in an Array || Stack Hard Question',
      'Lecture 59: Design Special Stack Problem || C++ Placement Course',
      'Lecture 60: Queues in C++ [STL + Implementation + Types of Queues]',
      'Lecture 61: Queue FAANG Interview Questions || Placement Series by Love Babbar',
    ],
  },
  {
    title: 'Trees and Binary Search Trees',
    lessons: [
      'Lecture 62: Binary Trees & its Representation || Different types of Traversals',
      'Lecture 63: Binary Tree FAANG Interview Questions || Part-1',
      'Lecture 64: Binary Tree FAANG Interview Questions || Part-2',
      'Lecture 65: Binary Tree FAANG Interview Questions || Part-3',
      'Lecture 66: Construct a Binary Tree from InOrder/PreOrder/PostOrder Traversal',
      'Lecture 67: Minimum Time to BURN the Entire Binary Tree || C++ Placement Series',
      'Lecture 68: Morris Traversal || Flatten a Binary tree to Linked List || C++ Placement Series',
      'Lecture 69: Binary Search Tree & its Implementation || Insertion, Deletion & Searching a Node',
      'Lecture 70: Binary Search Tree FAANG Interview Questions || Part-1',
      'Lecture 72: Merge 2 Binary Search Trees || C++ Placement Series',
      'Lecture 73: Largest BST in a Binary Tree || C++ Placement Series',
    ],
  },
  {
    title: 'Heaps',
    lessons: [
      'Lecture 74: Heaps in C++ || Heap Sort || Insertion/Deletion in Heap || Priority Queue STL',
      'Lecture 75: Heaps in C++ || Interview Questions || Part - 1',
      'Lecture 76: Heaps in C++ || Interview Questions || Part - 2',
    ],
  },
  {
    title: 'Dynamic Programming (DP)',
    lessons: [
      'Lecture 103: Minimum Cost Climbing Stairs || DP Series',
      'Lecture 104: Minimum Number of Coins || DP Series',
      'Lecture 105: Maximum Sum of Non-Adjacent Elements || DP Series',
      'Lecture 106: House Robbery Problem || DP Series',
      'Lecture 107: Cut Rod into Segments of X, Y, Z || DP Series',
      'Lecture 108: Count derangements || DP Series',
      'Lecture 109: Painting Fence Algorithm || DP Series',
      'Lecture 110: 0/1 KnapSack Problem || learn 2-D DP Concept || DP Series',
      'Lecture 111: Combination Sum IV Problem || DP Series',
      'Lecture 112: Perfect Squares Problem || DP Series',
      'Lecture 113: Minimum Cost for Tickets || Part-1 || DP Series',
      'Lecture 114: Minimum Cost for Tickets || Part-2 || DP Series',
      'Lecture 115: Largest Square area in Matrix || DP Series',
      'Lecture 116: Min Score Triangulation of Polygon || DP Series',
      'Lecture 117: Minimum Sideways Jump LeetCode || 2D-DP || DP Series',
      'Lecture 118: Reducing Dishes LeetCode || 2D-DP || DP Series',
      'Lecture 119: Longest Increasing Subsequence + Russian Doll LeetCode || DP + Binary Search',
      'Lecture 120: Maximum Height by Stacking Cuboid || DP Series',
      'Lecture 121: Pizza with 3n Slices || 2D - DP || DP Series',
      'Lecture 122: Number of Dice Rolls with Target Sum || DP Series',
      'Lecture 123: Partition Equal Subset Sum || DP Series',
      'Lecture 124: Minimum Swaps to make Subsequences Increasing || DP Series',
      'Lecture 125: Longest Arithmetic Subsequence || DP Series',
      'Lecture 126: Longest AP with given Difference "d" || DP Series',
      'Lecture 127: Unique Binary Search Trees || Catalan Number',
      'Lecture 128: Guess Number Higher or Lower || DP Series',
      'Lecture 129: Minimum Cost Tree From Leaf Values || DP Series',
      'Lecture 130: Buy and Sell Stock [Part 1] || DP Series',
      'Lecture 131: Buy and Sell Stock [Part 2] || DP Series',
      'Lecture 132: Buy and Sell Stock [Part 3] || DP Series',
      'Lecture 133: Buy and Sell Stock [Part 4] || DP Series',
      'Lecture 134: Buy and Sell Stock [Part 5] || DP Series',
      'Lecture 135: Longest Common Subsequence || DP on Strings',
      'Lecture 136: Longest Palindromic Subsequence || DP on Strings',
      'Lecture 137: EDIT Distance || DP on Strings',
      'Lecture 138: Maximum Rectangle with all 1\'s || DP Series',
      'Lecture 139: Wildcard Pattern Matching || DP Series',
    ],
  },
  {
    title: 'Greedy',
    lessons: [
      'Lecture 140: GREEDY ALGORITHMS in 1 VIDEO',
    ],
  },
];

const LEARNING_COURSES: Record<LearningCourseId, LearningCourse> = {
  cpp: {
    title: 'Learn C++ & DSA',
    provider: 'Apna College',
    description:
      "Learn C++ and data structures and algorithms with Apna College's video course. Watch each lesson here and use Next and Previous to move through the videos.",
    videoIds: CPP_COURSE_VIDEO_IDS,
    playlistId: 'PLfqMhTWNBTe137I_EPQd34TsgV6IO55pt',
  },
  java: {
    title: 'Learn Java & DSA',
    provider: 'CodeHelp by Babbar',
    description:
      "Follow CodeHelp by Babbar's DSA series. Watch each available lesson in the embedded player and move through the videos one at a time.",
    videoIds: JAVA_COURSE_VIDEO_IDS,
    playlistId: 'PLDzeHZWIZsTqNW1gvXXAicBgku9uPZeOC',
  },
  python: {
    title: 'DSA in Python',
    provider: 'YouTube video',
    description: 'Watch this DSA in Python lesson right here in the embedded video player.',
    videoIds: ['gPvYox9JIYI'],
  },
};

@Component({
  selector: 'app-root',
  imports: [CodeExplanationComponent, MemoryWalkthroughComponent],
  templateUrl: './app.html',
})
export class App implements AfterViewInit {
  protected readonly topics = TOPICS;
  protected readonly practiceTracks = [
    {
      id: 'c',
      name: 'C',
      icon: 'C',
      color: 'blue',
      accent: '#659ad2',
      logo: 'https://cdn.simpleicons.org/c/659ad2',
      problemCount: 47,
      status: 'completed',
      description:
        'Solve DSA challenges in C. Reference walkthroughs are available in C++, Java, and Python.',
      language: 'cpp',
    },
    {
      id: 'cpp',
      name: 'C++',
      icon: 'C++',
      color: 'violet',
      accent: '#00599c',
      logo: 'https://cdn.simpleicons.org/cplusplus/00599c',
      problemCount: 47,
      status: 'current',
      description: 'Practice interview patterns with the existing C++17 solutions.',
      language: 'cpp',
    },
    {
      id: 'java',
      name: 'Java',
      icon: 'J',
      color: 'orange',
      accent: '#f89820',
      logo: 'https://cdn.simpleicons.org/java/f89820',
      problemCount: 42,
      status: 'upcoming',
      description: 'Work through the curated problems with Java 17 examples.',
      language: 'java',
    },
    {
      id: 'python',
      name: 'Python',
      icon: 'Py',
      color: 'green',
      accent: '#3776ab',
      logo: 'https://cdn.simpleicons.org/python/3776ab',
      problemCount: 58,
      status: 'upcoming',
      description: 'Build problem-solving fluency with Python 3 examples.',
      language: 'python',
    },
    {
      id: 'dsa',
      name: 'DSA',
      icon: '⌘',
      color: 'pink',
      accent: '#a855f7',
      logo: '',
      problemCount: 47,
      status: 'upcoming',
      description: 'Choose from 12 data-structure and algorithm topics.',
      language: 'cpp',
    },
  ] as const;
  protected readonly featuredTopics = [
    ['arrays', 'Arrays'],
    ['strings', 'Strings'],
    ['trees', 'Trees'],
    ['graphs', 'Graphs'],
    ['dynamic-programming', 'DP'],
    ['sliding-window', 'Sliding Window'],
    ['two-pointers', 'Two Pointers'],
    ['backtracking', 'Backtracking'],
  ].flatMap(([id, label]) => {
    const topic = this.topics.find((item) => item.id === id);
    return topic ? [{ topic, label }] : [];
  });
  protected readonly roadmapPhases = [
    {
      number: 0,
      title: 'Foundations',
      duration: '1 week',
      topics: [
        'Choose one language: C++, Java, Python, or one you already know.',
        'Variables, loops, functions, arrays, and input/output.',
        'Time and space complexity (Big-O) with simple examples.',
        'Recursion basics: factorial and Fibonacci.',
      ],
    },
    {
      number: 1,
      title: 'Arrays and strings',
      duration: '2 weeks',
      topics: [
        'Traversal, reverse, rotate, and frequency count.',
        'Prefix sum, two pointers, and sliding window.',
        'Hashing with hash maps and hash sets.',
        'String problems: palindrome, anagram, and substring.',
      ],
    },
    {
      number: 2,
      title: 'Searching and sorting',
      duration: '1.5 weeks',
      topics: [
        'Linear search and binary search.',
        'Binary search on the answer.',
        'Bubble, selection, and insertion sort.',
        'Merge sort and quick sort.',
      ],
    },
    {
      number: 3,
      title: 'Linked list, stack, and queue',
      duration: '2 weeks',
      topics: [
        'Singly and doubly linked lists: reverse, middle, and merge.',
        'Cycle detection with slow and fast pointers.',
        'Stack: balanced brackets and next greater element.',
        'Queue, deque, and circular queue.',
      ],
    },
    {
      number: 4,
      title: 'Recursion and backtracking',
      duration: '2 weeks',
      topics: [
        'Generate subsets, permutations, and combinations.',
        'Solve N-Queens and Sudoku-style problems.',
      ],
    },
    {
      number: 5,
      title: 'Trees',
      duration: '3 weeks',
      topics: [
        'Binary tree traversals: inorder, preorder, postorder, and level-order.',
        'Height, diameter, and lowest common ancestor.',
        'Binary search trees: insert, search, delete, and validate.',
        'Heap and priority queue for top-K problems; then learn tries.',
      ],
    },
    {
      number: 6,
      title: 'Graphs',
      duration: '3 weeks',
      topics: [
        'Represent graphs with adjacency lists and matrices.',
        'BFS and DFS, including grid problems such as islands and flood fill.',
        'Cycle detection, topological sort, and Union-Find.',
        'Shortest paths with Dijkstra; minimum spanning trees with Kruskal and Prim.',
      ],
    },
    {
      number: 7,
      title: 'Dynamic programming',
      duration: '4 weeks',
      topics: [
        '1D DP: climbing stairs and house robber.',
        '2D and grid DP.',
        'Knapsack and subset sum.',
        'LCS, LIS, and edit distance.',
      ],
    },
    {
      number: 8,
      title: 'Greedy, bits, and intervals',
      duration: '1.5 weeks',
      topics: [
        'Greedy: activity selection and jump game.',
        'Interval problems: merge and insert.',
        'Bit manipulation basics.',
      ],
    },
    {
      number: 9,
      title: 'Revision and mock rounds',
      duration: '2 weeks',
      topics: [
        'Re-solve your weakest topics.',
        'Practice timed mixed sets of 2 to 3 problems.',
        'Run mock interviews.',
      ],
    },
  ];
  protected readonly roadmapStudyLoop = [
    'Learn the concept and dry-run it by hand.',
    'Solve 10 to 20 problems, from easy to medium.',
    'Write a one-page revision note with the pattern and common mistakes.',
    'Revisit the problems after 3 days and again after 2 weeks.',
  ];
  protected readonly currentView = signal<'overview' | 'topic' | 'course'>(
    this.courseIdFromPath() ? 'course' : 'overview',
  );
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly currentCourseId = signal<LearningCourseId | null>(this.courseIdFromPath());
  protected readonly currentLesson = signal(1);
  protected readonly learningCourses = [
    { id: 'cpp', label: 'C++', detail: 'Apna College · 144 videos', icon: 'C++' },
    { id: 'java', label: 'Java', detail: `CodeHelp by Babbar · ${JAVA_COURSE_VIDEO_IDS.length} videos`, icon: 'Java' },
    { id: 'python', label: 'Python', detail: 'DSA video course', icon: 'Py' },
  ] as const;
  protected readonly cppCourseChapters = CPP_COURSE_CHAPTERS;
  protected readonly javaCourseChapters = JAVA_COURSE_CHAPTERS;
  protected readonly activeCourseChapters = computed<CourseChapter[]>(() => {
    const courseId = this.currentCourseId();
    if (courseId === 'cpp') return this.cppCourseChapters;
    if (courseId === 'java') return this.javaCourseChapters;
    return [];
  });
  protected readonly currentLessonTitle = computed<string>(() => {
    const chapters = this.activeCourseChapters();
    const current = this.currentLesson();
    for (let c = 0; c < chapters.length; c++) {
      for (let l = 0; l < chapters[c].lessons.length; l++) {
        const title = chapters[c].lessons[l];
        if (this.getLessonNumber(c, l, title) === current) {
          return title;
        }
      }
    }
    return `Video ${current}`;
  });
  protected readonly activeCourse = computed(() => {
    const id = this.currentCourseId();
    return id ? LEARNING_COURSES[id] : null;
  });
  protected readonly courseEmbedUrl = computed<SafeResourceUrl | null>(() => {
    const course = this.activeCourse();
    if (!course) return null;
    const videoId = course.videoIds[this.currentLesson() - 1];
    if (!videoId) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${videoId}`,
    );
  });
  protected readonly activeSection = signal(this.sectionFromHash());
  protected readonly practiceStarted = signal(false);
  protected readonly activeTopicId = signal('arrays');
  protected readonly searchTerm = signal('');
  protected readonly difficultyFilter = signal('All levels');
  protected readonly expandedProblemId = signal<string | null>(null);
  protected readonly expandedCodeId = signal<string | null>(null);
  protected readonly isExampleOpen = signal(false);
  protected readonly isRealWorldExampleOpen = signal(false);
  protected readonly isTopicGuideOpen = signal(false);
  protected readonly activeExampleDifficulty = signal<'Easy' | 'Medium' | 'Hard'>('Easy');
  protected readonly activeLanguage = signal<'cpp' | 'java' | 'ts' | 'python'>('cpp');
  protected readonly problemLanguage = signal<'cpp' | 'java' | 'python'>('cpp');
  protected readonly copiedToast = signal<string | null>(null);
  protected readonly isCheatSheetOpen = signal(false);
  private readonly cheatSheetDialog =
    viewChild.required<ElementRef<HTMLDialogElement>>('cheatSheetDialog');
  protected readonly isMobileMenuOpen = signal(false);
  protected readonly isSearchOpen = signal(false);
  protected readonly theme = signal<'light' | 'dark'>(this.loadTheme());
  protected readonly completedIds = signal<Set<string>>(this.loadProgress());
  private readonly globalSearchInput = viewChild<ElementRef<HTMLInputElement>>('globalSearchInput');

  protected readonly activeTopic = computed(
    () => this.topics.find((topic) => topic.id === this.activeTopicId()) ?? this.topics[0],
  );

  protected readonly activeWorkedExample = computed<WorkedExample | undefined>(() => {
    const examples = this.activeTopic().examples;
    if (!examples || examples.length === 0) return undefined;
    return examples.find((e) => e.difficulty === this.activeExampleDifficulty()) ?? examples[0];
  });

  protected readonly activeCode = computed<string>(() => {
    const ex = this.activeWorkedExample();
    if (!ex) return this.activeTopic().exampleCode;
    switch (this.activeLanguage()) {
      case 'ts':
        return addCodeLineExplanations(ex.tsCode, 'ts');
      case 'python':
        return addCodeLineExplanations(ex.pythonCode, 'python');
      case 'java':
        if (!ex.javaCode) {
          throw new Error(
            `Missing Java worked example for ${this.activeTopicId()} ${this.activeExampleDifficulty()}`,
          );
        }
        return addCodeLineExplanations(ex.javaCode, 'java');
      default:
        return addCodeLineExplanations(ex.cppCode, 'cpp');
    }
  });

  protected readonly matchingProblems = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const source = search
      ? this.topics
      : this.topics.filter((topic) => topic.id === this.activeTopicId());

    return source
      .flatMap((topic) => topic.problems.map((problem) => ({ topic, problem })))
      .filter(({ topic, problem }) => {
        return (
          !search ||
          problem.title.toLowerCase().includes(search) ||
          topic.name.toLowerCase().includes(search) ||
          problem.approach.toLowerCase().includes(search)
        );
      });
  });

  protected readonly visibleProblems = computed(() =>
    this.matchingProblems().filter(
      ({ problem }) =>
        this.difficultyFilter() === 'All levels' || problem.difficulty === this.difficultyFilter(),
    ),
  );

  protected readonly problemCounts = computed(() => {
    const source = this.matchingProblems().map(({ problem }) => problem);

    return {
      all: source.length,
      easy: source.filter((problem) => problem.difficulty === 'Easy').length,
      medium: source.filter((problem) => problem.difficulty === 'Medium').length,
      hard: source.filter((problem) => problem.difficulty === 'Hard').length,
    };
  });

  protected readonly completedCount = computed(
    () =>
      this.activeTopic().problems.filter((problem) => this.completedIds().has(problem.id)).length,
  );

  protected readonly progressPercent = computed(() =>
    Math.round((this.completedCount() / this.activeTopic().problems.length) * 100),
  );

  protected readonly totalProblems = this.topics.reduce(
    (total, topic) => total + topic.problems.length,
    0,
  );

  constructor() {
    this.applyTheme(this.theme());
  }

  ngAfterViewInit(): void {
    const section = this.sectionFromHash();
    if (section === 'learn') return;

    const target = document.getElementById(section);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'instant' });
    }
  }

  @HostListener('window:hashchange')
  protected syncActiveSection(): void {
    this.activeSection.set(this.sectionFromHash());
  }

  @HostListener('window:popstate')
  protected syncViewFromPath(): void {
    const courseId = this.courseIdFromPath();
    this.currentCourseId.set(courseId);
    this.currentLesson.set(1);
    this.currentView.set(courseId ? 'course' : 'overview');
  }

  @HostListener('window:keydown', ['$event'])
  protected focusSearchOnShortcut(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.isSearchOpen.set(true);
      this.globalSearchInput()?.nativeElement.focus();
    }
  }

  private sectionFromHash(): 'learn' | 'practice' | 'roadmap' | 'about' {
    const section = typeof window === 'undefined' ? '' : window.location.hash.slice(1);
    if (section === 'practice' || section === 'roadmap' || section === 'about') return section;
    return 'learn';
  }

  private courseIdFromPath(): LearningCourseId | null {
    if (typeof window === 'undefined') return null;
    const match = window.location.pathname.match(/^\/learn\/(cpp|java|python)\/?$/);
    return match ? (match[1] as LearningCourseId) : null;
  }

  protected openLearningCourse(event: MouseEvent, courseId: LearningCourseId): void {
    event.preventDefault();
    window.history.pushState({}, '', `/learn/${courseId}`);
    this.currentCourseId.set(courseId);
    this.currentLesson.set(1);
    this.currentView.set('course');
    this.practiceStarted.set(false);
    window.scrollTo(0, 0);
  }

  protected getLessonNumber(chapterIndex: number, lessonIndex: number, lessonTitle: string): number {
    const courseId = this.currentCourseId();
    if (courseId === 'java') {
      const match = lessonTitle.match(/Lecture\s+(\d+)/i);
      if (match) {
        return parseInt(match[1], 10);
      }
    }
    const chapters = this.activeCourseChapters();
    let count = 0;
    for (let c = 0; c < chapterIndex; c++) {
      count += chapters[c].lessons.length;
    }
    return count + lessonIndex + 1;
  }

  protected isLessonActive(chapterIndex: number, lessonIndex: number, lessonTitle: string): boolean {
    return this.getLessonNumber(chapterIndex, lessonIndex, lessonTitle) === this.currentLesson();
  }

  protected isLessonAvailable(chapterIndex: number, lessonIndex: number, lessonTitle: string): boolean {
    const course = this.activeCourse();
    return !!course && this.getLessonNumber(chapterIndex, lessonIndex, lessonTitle) <= course.videoIds.length;
  }

  protected isChapterActive(chapter: CourseChapter, chapterIndex: number): boolean {
    return chapter.lessons.some((lesson, lessonIndex) =>
      this.isLessonActive(chapterIndex, lessonIndex, lesson)
    );
  }

  protected isChapterOpen(chapter: CourseChapter, chapterIndex: number): boolean {
    return chapterIndex === 0 || this.isChapterActive(chapter, chapterIndex);
  }

  protected selectLesson(chapterIndex: number, lessonIndex: number, lessonTitle: string): void {
    const lessonNum = this.getLessonNumber(chapterIndex, lessonIndex, lessonTitle);
    const course = this.activeCourse();
    if (!course) return;
    if (lessonNum >= 1 && lessonNum <= course.videoIds.length) {
      this.currentLesson.set(lessonNum);
    }
  }

  protected nextLesson(): void {
    const course = this.activeCourse();
    if (course?.playlistId && this.currentLesson() < course.videoIds.length) {
      this.currentLesson.update((lesson) => lesson + 1);
    }
  }

  protected previousLesson(): void {
    if (this.activeCourse()?.playlistId && this.currentLesson() > 1) {
      this.currentLesson.update((lesson) => lesson - 1);
    }
  }

  protected goHome(event: MouseEvent): void {
    event.preventDefault();
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    this.currentCourseId.set(null);
    this.currentView.set('overview');
    this.activeSection.set('learn');
    window.scrollTo(0, 0);
  }

  protected selectTopic(topicId: string, scrollToTop = true): void {
    this.activeTopicId.set(topicId);
    this.currentView.set('topic');
    this.activeSection.set('practice');
    this.practiceStarted.set(true);
    this.searchTerm.set('');
    this.difficultyFilter.set('All levels');
    this.expandedProblemId.set(null);
    this.expandedCodeId.set(null);
    this.isRealWorldExampleOpen.set(false);
    this.isTopicGuideOpen.set(false);
    this.activeExampleDifficulty.set('Easy');
    if (scrollToTop) window.scrollTo(0, 0);
  }

  protected openSection(id: string): void {
    if (id === 'learn' || id === 'practice' || id === 'roadmap' || id === 'about') {
      this.activeSection.set(id);
    }
    this.currentView.set('overview');
    if (id === 'practice') {
      this.practiceStarted.set(false);
      this.searchTerm.set('');
      this.difficultyFilter.set('All levels');
    }
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  protected toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  protected selectTopicFromDropdown(event: Event): void {
    const select = event.currentTarget;
    if (!(select instanceof HTMLSelectElement) || !select.value) return;

    const topicId = select.value;
    if (this.topics.some((topic) => topic.id === topicId)) {
      this.selectTopic(topicId, false);
    }
  }

  protected startPracticeTrack(trackId: (typeof this.practiceTracks)[number]['id']): void {
    const track = this.practiceTracks.find((item) => item.id === trackId);
    if (!track) return;

    this.problemLanguage.set(track.language);
    this.activeLanguage.set(track.language);
    this.selectTopic('arrays', false);
  }

  protected languageProgress(track: (typeof this.practiceTracks)[number]): number {
    if (track.status === 'completed') return 100;
    if (track.status === 'upcoming') return 0;
    return Math.min(100, Math.round((this.completedIds().size / track.problemCount) * 100));
  }

  protected toggleSearch(): void {
    this.isSearchOpen.update((open) => !open);
    if (this.isSearchOpen()) {
      requestAnimationFrame(() => this.globalSearchInput()?.nativeElement.focus());
    }
  }

  protected updateSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
    if (value.trim()) this.practiceStarted.set(true);
  }

  protected setDifficulty(event: Event): void {
    this.difficultyFilter.set((event.target as HTMLSelectElement).value);
  }

  protected setDifficultyFilterValue(diff: string): void {
    this.difficultyFilter.set(diff);
  }

  protected clearFilters(): void {
    this.searchTerm.set('');
    this.difficultyFilter.set('All levels');
    this.expandedProblemId.set(null);
    this.expandedCodeId.set(null);
  }

  protected setExampleDifficulty(diff: 'Easy' | 'Medium' | 'Hard'): void {
    this.activeExampleDifficulty.set(diff);
  }

  protected setLanguage(lang: 'cpp' | 'java' | 'ts' | 'python'): void {
    this.activeLanguage.set(lang);
  }

  protected setProblemLanguage(lang: 'cpp' | 'java' | 'python'): void {
    this.problemLanguage.set(lang);
  }

  protected exampleCodeExtension(): string {
    switch (this.activeLanguage()) {
      case 'java':
        return 'java';
      case 'python':
        return 'py';
      case 'ts':
        return 'ts';
      default:
        return 'cpp';
    }
  }

  protected codeExtension(): string {
    return this.problemLanguage() === 'python'
      ? 'py'
      : this.problemLanguage() === 'java'
        ? 'java'
        : 'cpp';
  }

  protected problemCode(problem: Problem): string {
    const language = this.problemLanguage();
    if (language === 'cpp') return problem.code;
    const code = getProblemLanguageSolutionById(problem.id, language);
    if (!code) {
      throw new Error(`Missing ${language} solution for ${problem.id}`);
    }
    return addCodeLineExplanations(code, language);
  }

  protected async copyCode(code: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(code);
      this.copiedToast.set('Code copied to clipboard!');
      setTimeout(() => this.copiedToast.set(null), 2500);
    } catch {
      this.copiedToast.set('Could not copy automatically');
      setTimeout(() => this.copiedToast.set(null), 2500);
    }
  }

  protected toggleSolution(problemId: string): void {
    if (this.expandedProblemId() === problemId) {
      this.expandedProblemId.set(null);
      this.expandedCodeId.set(null);
      return;
    }

    this.expandedProblemId.set(problemId);
    this.expandedCodeId.set(problemId);
  }

  protected toggleProblemCode(problemId: string): void {
    this.expandedCodeId.update((current) => (current === problemId ? null : problemId));
  }

  protected toggleComplete(problemId: string): void {
    this.completedIds.update((current) => {
      const next = new Set(current);
      if (next.has(problemId)) {
        next.delete(problemId);
      } else {
        next.add(problemId);
      }
      localStorage.setItem('pattern-prep-progress', JSON.stringify([...next]));
      return next;
    });
  }

  protected isCompleted(problemId: string): boolean {
    return this.completedIds().has(problemId);
  }

  protected scrollToPractice(): void {
    document.getElementById('practice')?.scrollIntoView({ behavior: 'smooth' });
  }

  protected toggleExample(): void {
    this.isExampleOpen.update((open) => !open);
  }

  protected toggleRealWorldExample(): void {
    this.isRealWorldExampleOpen.update((open) => !open);
    this.isTopicGuideOpen.set(true);
  }

  protected toggleTopicGuide(): void {
    this.isTopicGuideOpen.update((open) => !open);
  }

  protected toggleCheatSheet(): void {
    const dialog = this.cheatSheetDialog().nativeElement;
    if (dialog.open) {
      dialog.close();
      return;
    }

    dialog.showModal();
    this.isCheatSheetOpen.set(true);
  }

  protected closeCheatSheet(): void {
    const dialog = this.cheatSheetDialog().nativeElement;
    if (dialog.open) dialog.close();
    this.isCheatSheetOpen.set(false);
  }

  protected onCheatSheetClosed(): void {
    this.isCheatSheetOpen.set(false);
  }

  protected closeCheatSheetOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeCheatSheet();
  }

  protected toggleTheme(): void {
    const next = this.theme() === 'light' ? 'dark' : 'light';
    this.theme.set(next);
    this.applyTheme(next);
    localStorage.setItem('pattern-prep-theme', next);
  }

  private applyTheme(theme: 'light' | 'dark'): void {
    document.documentElement.dataset['theme'] = theme;
    document.documentElement.style.colorScheme = theme;
  }

  private loadTheme(): 'light' | 'dark' {
    try {
      return localStorage.getItem('pattern-prep-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  }

  private loadProgress(): Set<string> {
    try {
      const stored = localStorage.getItem('pattern-prep-progress');
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      return new Set(
        Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [],
      );
    } catch {
      return new Set<string>();
    }
  }
}
