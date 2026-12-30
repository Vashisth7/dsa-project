import { CPP_COURSE_VIDEO_IDS, JAVA_COURSE_VIDEO_IDS } from './learning-course-videos';
import { SERIES_PLAYLIST_VIDEOS } from './playlist-series-videos';

export type LearningCourseId = 'cpp' | 'java' | 'python';

export interface LearningCourse {
  title: string;
  provider: string;
  description: string;
  videoIds: readonly string[];
  playlistId?: string;
}

export interface LearningSeries {
  id: string;
  title: string;
  instructor: string;
  type: 'playlist' | 'oneshot';
  meta: string;
  isPrimary?: boolean;
  videoId?: string;
  playlistId?: string;
  youtubeUrl: string;
}

export interface CourseChapter {
  title: string;
  lessons: string[];
}

export const LEARNING_SERIES: Record<LearningCourseId, LearningSeries[]> = {
  cpp: [
    {
      id: 'cpp-apna-college',
      title: 'Complete C++ & DSA Series',
      instructor: 'Apna College',
      type: 'playlist',
      meta: '144 videos · Tracked',
      isPrimary: true,
      playlistId: 'PLfqMhTWNBTe137I_EPQd34TsgV6IO55pt',
      youtubeUrl: 'https://www.youtube.com/playlist?list=PLfqMhTWNBTe137I_EPQd34TsgV6IO55pt',
    },
    {
      id: 'cpp-striver-a2z',
      title: 'A2Z DSA Course',
      instructor: 'Striver (take U forward)',
      type: 'playlist',
      meta: `${SERIES_PLAYLIST_VIDEOS['cpp-striver-a2z'].length} videos · Tracked`,
      playlistId: 'PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz',
      youtubeUrl: 'https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz',
    },
    {
      id: 'cpp-love-babbar',
      title: 'Complete C++ Placement DSA',
      instructor: 'CodeHelp - by Babbar',
      type: 'playlist',
      meta: `${SERIES_PLAYLIST_VIDEOS['cpp-love-babbar'].length} videos · Tracked`,
      playlistId: 'PLDzeHZWIZsTryvtXdMr6rPh4IDexB5NIA',
      youtubeUrl: 'https://www.youtube.com/playlist?list=PLDzeHZWIZsTryvtXdMr6rPh4IDexB5NIA',
    },
    {
      id: 'cpp-striver-basics-oneshot',
      title: 'C++ Basics in One Shot',
      instructor: 'Striver (take U forward)',
      type: 'oneshot',
      meta: 'One-Shot · L1 Foundation',
      videoId: 'EAR7De6Goz4',
      youtubeUrl: 'https://www.youtube.com/watch?v=EAR7De6Goz4',
    },
    {
      id: 'cpp-striver-stl-oneshot',
      title: 'Complete C++ STL in 1 Video',
      instructor: 'Striver (take U forward)',
      type: 'oneshot',
      meta: 'One-Shot · STL & Complexity',
      videoId: 'RRVYpIET_RU',
      youtubeUrl: 'https://www.youtube.com/watch?v=RRVYpIET_RU',
    },
  ],
  java: [
    {
      id: 'java-codehelp',
      title: 'Core Java & DSA Series',
      instructor: 'CodeHelp by Babbar',
      type: 'playlist',
      meta: `${JAVA_COURSE_VIDEO_IDS.length} videos · Tracked`,
      isPrimary: true,
      playlistId: 'PLDzeHZWIZsTqNW1gvXXAicBgku9uPZeOC',
      youtubeUrl: 'https://www.youtube.com/playlist?list=PLDzeHZWIZsTqNW1gvXXAicBgku9uPZeOC',
    },
    {
      id: 'java-kunal',
      title: 'Java + DSA + Interview Prep',
      instructor: 'Kunal Kushwaha',
      type: 'playlist',
      meta: `${SERIES_PLAYLIST_VIDEOS['java-kunal'].length} videos · Tracked`,
      playlistId: 'PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ',
      youtubeUrl: 'https://www.youtube.com/playlist?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ',
    },
    {
      id: 'java-apna-college',
      title: 'Java & DSA Placement Course',
      instructor: 'Apna College',
      type: 'playlist',
      meta: `${SERIES_PLAYLIST_VIDEOS['java-apna-college'].length} videos · Tracked`,
      playlistId: 'PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
      youtubeUrl: 'https://www.youtube.com/playlist?list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop',
    },
    {
      id: 'java-bro-code-oneshot',
      title: 'DSA Full Course (Java)',
      instructor: 'Bro Code',
      type: 'oneshot',
      meta: 'One-Shot · ~4 hrs',
      videoId: 'CBYHwZcbD-s',
      youtubeUrl: 'https://www.youtube.com/watch?v=CBYHwZcbD-s',
    },
    {
      id: 'java-freecodecamp-oneshot',
      title: 'Data Structures Easy to Advanced',
      instructor: 'freeCodeCamp (William Fiset)',
      type: 'oneshot',
      meta: 'One-Shot · ~8 hrs',
      videoId: 'RBSGKlAvoiM',
      youtubeUrl: 'https://www.youtube.com/watch?v=RBSGKlAvoiM',
    },
  ],
  python: [
    {
      id: 'py-freecodecamp-oneshot',
      title: 'DSA in Python Full Course',
      instructor: 'freeCodeCamp.org',
      type: 'oneshot',
      meta: 'One-Shot · Complete Basics',
      isPrimary: true,
      videoId: 'pkYVOmU3MgA',
      youtubeUrl: 'https://www.youtube.com/watch?v=pkYVOmU3MgA',
    },
    {
      id: 'py-greg-hogg',
      title: 'Complete DSA Pathway (Python)',
      instructor: 'Greg Hogg',
      type: 'playlist',
      meta: `${SERIES_PLAYLIST_VIDEOS['py-greg-hogg'].length} videos · Tracked`,
      playlistId: 'PLKYEe2WisBTFEr6laH5bR2J19j7sl5O8R',
      youtubeUrl: 'https://www.youtube.com/playlist?list=PLKYEe2WisBTFEr6laH5bR2J19j7sl5O8R',
    },
    {
      id: 'py-codebasics',
      title: 'Data Structures & Algorithms in Python',
      instructor: 'Codebasics',
      type: 'playlist',
      meta: `${SERIES_PLAYLIST_VIDEOS['py-codebasics'].length} videos · Tracked`,
      playlistId: 'PLeo1K3hjS3uu_n_a__MI_KktGTLYopZ12',
      youtubeUrl: 'https://www.youtube.com/playlist?list=PLeo1K3hjS3uu_n_a__MI_KktGTLYopZ12',
    },
    {
      id: 'py-quick-lesson',
      title: 'DSA in Python Lesson',
      instructor: 'YouTube Lesson',
      type: 'oneshot',
      meta: 'One-Shot · Quick Crash',
      videoId: 'mj4kU-XDI3I',
      youtubeUrl: 'https://www.youtube.com/watch?v=mj4kU-XDI3I',
    },
  ],
};

export const CPP_COURSE_CHAPTERS: CourseChapter[] = [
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

export const LEARNING_COURSES: Record<LearningCourseId, LearningCourse> = {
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
    provider: 'freeCodeCamp · Greg Hogg · Codebasics',
    description:
      'Watch full DSA in Python playlists or one-shot crash courses right here in the embedded player.',
    videoIds: ['pkYVOmU3MgA'],
  },
};

export const LEARNING_COURSE_CARDS = [
  { id: 'cpp', label: 'C++', provider: 'Apna College, Striver & Babbar', detail: '5 series & one-shots · Complete DSA', level: 'Beginner → Pro', icon: 'C++' },
  { id: 'java', label: 'Java', provider: 'CodeHelp, Kunal & Apna College', detail: '5 series & one-shots · Core DSA', level: 'Structured Series', icon: 'Java' },
  { id: 'python', label: 'Python', provider: 'freeCodeCamp, Greg Hogg & Codebasics', detail: '4 series & one-shots · Full DSA', level: 'Quick Start', icon: 'Py' },
] as const;

export const PRACTICE_TRACKS = [
  {
    id: 'c',
    name: 'C',
    icon: 'C',
    color: 'blue',
    accent: '#659ad2',
    logo: 'https://cdn.simpleicons.org/c/659ad2',
    problemCount: 47,
    status: 'completed',
    description: 'Solve DSA challenges in C. Reference walkthroughs are available in C++, Java, and Python.',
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

export const ROADMAP_PHASES = [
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

export const ROADMAP_STUDY_LOOP = [
  'Learn the concept and dry-run it by hand.',
  'Solve 10 to 20 problems, from easy to medium.',
  'Write a one-page revision note with the pattern and common mistakes.',
  'Revisit the problems after 3 days and again after 2 weeks.',
];
