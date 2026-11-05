# Pattern Prep — DSA Mastery Hub

An interactive, pattern-centric Data Structures & Algorithms learning workstation built with **Angular 21** using standalone components and Angular Signals. Features 12 core DSA topics, 36 multi-tier worked examples (Easy, Medium, Hard) in C++17, TypeScript, and Python 3, 180 curated interview problems, an interactive Two Sum algorithm stepper, and a quick-reference DSA Pattern Cheat Sheet.

## What's New & High-Impact

1. **Interactive Algorithm Lab (Two Sum Real-Time Stepper)**:
   - Live visual step-through of the Two Sum hash map pattern ($O(n)$ single pass vs $O(n^2)$ quadratic brute force).
   - Real-time complement calculations (`target - nums[i] = complement`).
   - Dynamic memory visualization of the array pointer and `unordered_map<int, int> seen` table.
   - Quick presets (Default, Adjacent, Duplicates, Negatives) and custom array/target inputs.

2. **Graduated Worked Examples by Difficulty (Easy · Medium · Hard)**:
   - Every topic now includes 3 distinct worked examples categorized into **Easy**, **Medium**, and **Hard** tiers.
   - Switch between **C++17**, **TypeScript (Angular)**, and **Python 3** implementations.
   - Includes intuitive breakdowns, step-by-step explanations, and Big-O time/space complexity analysis.
   - One-click **Copy Code** button with instant clipboard feedback.

3. **Pristine C++ Code Generation & Clean Headers**:
   - Replaced bloated static 18-header dumps with dynamic, problem-specific `#include` resolution (e.g. `<iostream>`, `<unordered_map>`, `<vector>`).
   - Built a robust C++ code formatter that preserves `for (int i = 0; i < n; ++i)` header integrity, handles blocks and initializer lists, and formats 4-space indentation cleanly.

4. **DSA Pattern Cheat Sheet Drawer**:
   - Fast lookup for high-yield interview triggers: Hash Map, Two Pointers, Sliding Window, Monotonic Stack, Fast & Slow Pointers, Binary Search, BFS/DFS, and Dynamic Programming.

5. **Difficulty Breakdown & Filter Chips**:
   - Instant filtering by **All**, **Easy (60)**, **Medium (84)**, and **Hard (36)** problems.
   - Tiered completion badges in the hero section.

---

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

---

## Build and Test

```bash
npm run build
npm test
```
