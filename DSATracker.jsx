import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const MOTIVATIONAL_QUOTES = [
  "One question today is better than none.",
  "Consistency beats intensity.",
  "Future you will thank today's effort.",
  "Your competition studies 1 hour. You study 2. That gap compounds every day.",
  "Hard problems today = easy interviews tomorrow.",
  "Every solved question is a step closer to that offer.",
  "Show up. Code. Repeat.",
  "The best time to start was yesterday. The second best time is now.",
  "Code today, ace tomorrow.",
  "50 days. 150+ problems. One offer. Let's get it.",
];

const ACHIEVEMENTS = [
  { id: "first", icon: "🏆", title: "First Blood", desc: "First question solved", req: (s) => s.completed >= 1 },
  { id: "streak7", icon: "🔥", title: "7-Day Streak", desc: "7 days in a row", req: (s) => s.streak >= 7 },
  { id: "q25", icon: "⚡", title: "Quarter Century", desc: "25 questions solved", req: (s) => s.completed >= 25 },
  { id: "q50", icon: "🚀", title: "50 Questions", desc: "50 questions solved", req: (s) => s.completed >= 50 },
  { id: "q100", icon: "👑", title: "Centurion", desc: "100 questions solved", req: (s) => s.completed >= 100 },
  { id: "q150", icon: "💎", title: "DSA Warrior", desc: "150+ questions solved", req: (s) => s.completed >= 150 },
  { id: "phase1", icon: "🎯", title: "Phase 1 Done", desc: "Days 1-14 complete", req: (s) => s.completed >= 50 },
  { id: "streak3", icon: "✨", title: "3-Day Streak", desc: "3 days in a row", req: (s) => s.streak >= 3 },
];

const DSA_QUESTIONS = [
  // Day 1
  { id: "1", day: 1, num: "1", name: "Two Sum", difficulty: "Easy", topic: "Arrays", link: "https://leetcode.com/problems/two-sum/", companies: "Amazon, Google, MS, JPM" },
  { id: "2", day: 1, num: "53", name: "Maximum Subarray", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/maximum-subarray/", companies: "Google, Amazon, GS" },
  { id: "3", day: 1, num: "121", name: "Best Time to Buy & Sell Stock", difficulty: "Easy", topic: "Arrays", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", companies: "JPM, DB, Barclays, Amazon" },
  { id: "4", day: 1, num: "238", name: "Product of Array Except Self", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/product-of-array-except-self/", companies: "Amazon, Google, Meta" },
  // Day 2
  { id: "5", day: 2, num: "75", name: "Sort Colors", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/sort-colors/", companies: "Amazon, Google" },
  { id: "6", day: 2, num: "56", name: "Merge Intervals", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/merge-intervals/", companies: "JPM, GS, Amazon, Google" },
  { id: "7", day: 2, num: "48", name: "Rotate Image", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/rotate-image/", companies: "Amazon, Microsoft" },
  { id: "8", day: 2, num: "54", name: "Spiral Matrix", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/spiral-matrix/", companies: "JPM, MS, Amazon, Google" },
  // Day 3
  { id: "9", day: 3, num: "560", name: "Subarray Sum Equals K", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/subarray-sum-equals-k/", companies: "Amazon, GS, Facebook" },
  { id: "10", day: 3, num: "242", name: "Valid Anagram", difficulty: "Easy", topic: "Strings", link: "https://leetcode.com/problems/valid-anagram/", companies: "JPM, Amazon, MS" },
  { id: "11", day: 3, num: "49", name: "Group Anagrams", difficulty: "Medium", topic: "Strings", link: "https://leetcode.com/problems/group-anagrams/", companies: "Amazon, Google, Meta" },
  { id: "12", day: 3, num: "3", name: "Longest Substring Without Repeating Chars", difficulty: "Medium", topic: "Strings", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", companies: "JPM, GS, Amazon, Google" },
  // Day 4
  { id: "13", day: 4, num: "5", name: "Longest Palindromic Substring", difficulty: "Medium", topic: "Strings", link: "https://leetcode.com/problems/longest-palindromic-substring/", companies: "Amazon, Google, MS" },
  { id: "14", day: 4, num: "647", name: "Palindromic Substrings", difficulty: "Medium", topic: "Strings", link: "https://leetcode.com/problems/palindromic-substrings/", companies: "Apple, Google" },
  { id: "15", day: 4, num: "28", name: "Find the Index of First Occurrence", difficulty: "Easy", topic: "Strings", link: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/", companies: "Amazon, JPM, MS" },
  { id: "16", day: 4, num: "392", name: "Is Subsequence", difficulty: "Easy", topic: "Strings", link: "https://leetcode.com/problems/is-subsequence/", companies: "Amazon, JPM, Uber" },
  // Day 5
  { id: "17", day: 5, num: "169", name: "Majority Element", difficulty: "Easy", topic: "Hashing", link: "https://leetcode.com/problems/majority-element/", companies: "Amazon, Google, JPM" },
  { id: "18", day: 5, num: "128", name: "Longest Consecutive Sequence", difficulty: "Medium", topic: "Hashing", link: "https://leetcode.com/problems/longest-consecutive-sequence/", companies: "Amazon, Google, GS" },
  { id: "19", day: 5, num: "347", name: "Top K Frequent Elements", difficulty: "Medium", topic: "Hashing", link: "https://leetcode.com/problems/top-k-frequent-elements/", companies: "Amazon, Meta, JPM" },
  // Day 6
  { id: "20", day: 6, num: "454", name: "4Sum II", difficulty: "Medium", topic: "Hashing", link: "https://leetcode.com/problems/4sum-ii/", companies: "Google, Amazon" },
  { id: "21", day: 6, num: "15", name: "3Sum", difficulty: "Medium", topic: "Two Pointers", link: "https://leetcode.com/problems/3sum/", companies: "JPM, GS, Amazon, Google" },
  { id: "22", day: 6, num: "16", name: "3Sum Closest", difficulty: "Medium", topic: "Two Pointers", link: "https://leetcode.com/problems/3sum-closest/", companies: "Amazon, Google" },
  { id: "23", day: 6, num: "11", name: "Container With Most Water", difficulty: "Medium", topic: "Two Pointers", link: "https://leetcode.com/problems/container-with-most-water/", companies: "Amazon, GS, Google, JPM" },
  // Day 7
  { id: "24", day: 7, num: "167", name: "Two Sum II - Input Array Is Sorted", difficulty: "Medium", topic: "Two Pointers", link: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", companies: "Amazon, MS, JPM" },
  { id: "25", day: 7, num: "42", name: "Trapping Rain Water", difficulty: "Hard", topic: "Two Pointers", link: "https://leetcode.com/problems/trapping-rain-water/", companies: "GS, JPM, Amazon, Google" },
  { id: "26", day: 7, num: "26", name: "Remove Duplicates from Sorted Array", difficulty: "Easy", topic: "Two Pointers", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/", companies: "Amazon, JPM, MS" },
  // Day 8
  { id: "27", day: 8, num: "643", name: "Maximum Average Subarray I", difficulty: "Easy", topic: "Sliding Window", link: "https://leetcode.com/problems/maximum-average-subarray-i/", companies: "Amazon, MS" },
  { id: "28", day: 8, num: "424", name: "Longest Repeating Char Replacement", difficulty: "Medium", topic: "Sliding Window", link: "https://leetcode.com/problems/longest-repeating-character-replacement/", companies: "Google, Amazon, JPM" },
  { id: "29", day: 8, num: "76", name: "Minimum Window Substring", difficulty: "Hard", topic: "Sliding Window", link: "https://leetcode.com/problems/minimum-window-substring/", companies: "GS, Google, MS, Amazon" },
  { id: "30", day: 8, num: "567", name: "Permutation in String", difficulty: "Medium", topic: "Sliding Window", link: "https://leetcode.com/problems/permutation-in-string/", companies: "Amazon, MS, JPM" },
  // Day 9
  { id: "31", day: 9, num: "303", name: "Range Sum Query - Immutable", difficulty: "Easy", topic: "Binary Search", link: "https://leetcode.com/problems/range-sum-query-immutable/", companies: "JPM, GS, Amazon" },
  { id: "32", day: 9, num: "304", name: "Range Sum Query 2D - Immutable", difficulty: "Medium", topic: "Binary Search", link: "https://leetcode.com/problems/range-sum-query-2d-immutable/", companies: "Google, Amazon" },
  { id: "33", day: 9, num: "704", name: "Binary Search", difficulty: "Easy", topic: "Binary Search", link: "https://leetcode.com/problems/binary-search/", companies: "All companies" },
  { id: "34", day: 9, num: "33", name: "Search in Rotated Sorted Array", difficulty: "Medium", topic: "Binary Search", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/", companies: "JPM, GS, Amazon, Google" },
  // Day 10
  { id: "35", day: 10, num: "153", name: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", topic: "Binary Search", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", companies: "Amazon, JPM, MS" },
  { id: "36", day: 10, num: "74", name: "Search a 2D Matrix", difficulty: "Medium", topic: "Binary Search", link: "https://leetcode.com/problems/search-a-2d-matrix/", companies: "Amazon, Google, JPM" },
  { id: "37", day: 10, num: "875", name: "Koko Eating Bananas", difficulty: "Medium", topic: "Binary Search", link: "https://leetcode.com/problems/koko-eating-bananas/", companies: "Amazon, Google, GS" },
  // Day 11
  { id: "38", day: 11, num: "912", name: "Sort an Array", difficulty: "Medium", topic: "Sorting", link: "https://leetcode.com/problems/sort-an-array/", companies: "Amazon, Google" },
  { id: "39", day: 11, num: "315", name: "Count of Smaller Numbers After Self", difficulty: "Hard", topic: "Sorting", link: "https://leetcode.com/problems/count-of-smaller-numbers-after-self/", companies: "Google, Amazon, GS" },
  { id: "40", day: 11, num: "179", name: "Largest Number", difficulty: "Medium", topic: "Sorting", link: "https://leetcode.com/problems/largest-number/", companies: "JPM, Amazon, MS" },
  // Day 12
  { id: "41", day: 12, num: "206", name: "Reverse Linked List", difficulty: "Easy", topic: "Linked Lists", link: "https://leetcode.com/problems/reverse-linked-list/", companies: "JPM, MS, Amazon, GS" },
  { id: "42", day: 12, num: "21", name: "Merge Two Sorted Lists", difficulty: "Easy", topic: "Linked Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/", companies: "Amazon, JPM, Google" },
  { id: "43", day: 12, num: "141", name: "Linked List Cycle", difficulty: "Easy", topic: "Linked Lists", link: "https://leetcode.com/problems/linked-list-cycle/", companies: "Amazon, MS, JPM" },
  { id: "44", day: 12, num: "142", name: "Linked List Cycle II", difficulty: "Medium", topic: "Linked Lists", link: "https://leetcode.com/problems/linked-list-cycle-ii/", companies: "Amazon, Google, GS" },
  // Day 13
  { id: "45", day: 13, num: "876", name: "Middle of the Linked List", difficulty: "Easy", topic: "Linked Lists", link: "https://leetcode.com/problems/middle-of-the-linked-list/", companies: "Amazon, JPM" },
  { id: "46", day: 13, num: "143", name: "Reorder List", difficulty: "Medium", topic: "Linked Lists", link: "https://leetcode.com/problems/reorder-list/", companies: "Amazon, Google, JPM" },
  { id: "47", day: 13, num: "138", name: "Copy List with Random Pointer", difficulty: "Medium", topic: "Linked Lists", link: "https://leetcode.com/problems/copy-list-with-random-pointer/", companies: "Amazon, MS, GS" },
  // Day 14 - Revision
  { id: "48", day: 14, num: "1", name: "Two Sum (revisit)", difficulty: "Easy", topic: "Arrays", link: "https://leetcode.com/problems/two-sum/", companies: "All IBs" },
  { id: "49", day: 14, num: "15", name: "3Sum (revisit)", difficulty: "Medium", topic: "Two Pointers", link: "https://leetcode.com/problems/3sum/", companies: "JPM, GS" },
  { id: "50", day: 14, num: "76", name: "Min Window Substring (revisit)", difficulty: "Hard", topic: "Sliding Window", link: "https://leetcode.com/problems/minimum-window-substring/", companies: "GS, Google" },
  { id: "51", day: 14, num: "33", name: "Search Rotated Array (revisit)", difficulty: "Medium", topic: "Binary Search", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/", companies: "Amazon, JPM" },
  { id: "52", day: 14, num: "143", name: "Reorder List (revisit)", difficulty: "Medium", topic: "Linked Lists", link: "https://leetcode.com/problems/reorder-list/", companies: "Amazon, Google" },
  // Day 15
  { id: "53", day: 15, num: "20", name: "Valid Parentheses", difficulty: "Easy", topic: "Stack", link: "https://leetcode.com/problems/valid-parentheses/", companies: "JPM, GS, Amazon, Google" },
  { id: "54", day: 15, num: "155", name: "Min Stack", difficulty: "Medium", topic: "Stack", link: "https://leetcode.com/problems/min-stack/", companies: "Amazon, MS, JPM" },
  { id: "55", day: 15, num: "150", name: "Evaluate Reverse Polish Notation", difficulty: "Medium", topic: "Stack", link: "https://leetcode.com/problems/evaluate-reverse-polish-notation/", companies: "Amazon, MS" },
  { id: "56", day: 15, num: "739", name: "Daily Temperatures", difficulty: "Medium", topic: "Stack", link: "https://leetcode.com/problems/daily-temperatures/", companies: "Amazon, GS, Google" },
  // Day 16
  { id: "57", day: 16, num: "225", name: "Implement Stack using Queues", difficulty: "Easy", topic: "Queue", link: "https://leetcode.com/problems/implement-stack-using-queues/", companies: "Amazon, MS" },
  { id: "58", day: 16, num: "496", name: "Next Greater Element I", difficulty: "Easy", topic: "Stack", link: "https://leetcode.com/problems/next-greater-element-i/", companies: "Amazon, JPM, GS" },
  { id: "59", day: 16, num: "84", name: "Largest Rectangle in Histogram", difficulty: "Hard", topic: "Stack", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/", companies: "GS, Amazon, Google, JPM" },
  // Day 17
  { id: "60", day: 17, num: "215", name: "Kth Largest Element in Array", difficulty: "Medium", topic: "Heaps", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/", companies: "Amazon, GS, JPM, Google" },
  { id: "61", day: 17, num: "23", name: "Merge K Sorted Lists", difficulty: "Hard", topic: "Heaps", link: "https://leetcode.com/problems/merge-k-sorted-lists/", companies: "GS, JPM, MS, Amazon" },
  { id: "62", day: 17, num: "703", name: "Kth Largest Element in a Stream", difficulty: "Easy", topic: "Heaps", link: "https://leetcode.com/problems/kth-largest-element-in-a-stream/", companies: "Amazon, MS, JPM" },
  // Day 18
  { id: "63", day: 18, num: "621", name: "Task Scheduler", difficulty: "Medium", topic: "Heaps", link: "https://leetcode.com/problems/task-scheduler/", companies: "Amazon, MS, Google" },
  { id: "64", day: 18, num: "295", name: "Find Median from Data Stream", difficulty: "Hard", topic: "Heaps", link: "https://leetcode.com/problems/find-median-from-data-stream/", companies: "GS, JPM, Amazon, Google" },
  { id: "65", day: 18, num: "509", name: "Fibonacci Number", difficulty: "Easy", topic: "Recursion", link: "https://leetcode.com/problems/fibonacci-number/", companies: "Amazon, JPM" },
  // Day 19
  { id: "66", day: 19, num: "78", name: "Subsets", difficulty: "Medium", topic: "Backtracking", link: "https://leetcode.com/problems/subsets/", companies: "Amazon, Google, JPM" },
  { id: "67", day: 19, num: "46", name: "Permutations", difficulty: "Medium", topic: "Backtracking", link: "https://leetcode.com/problems/permutations/", companies: "Amazon, GS, Google" },
  { id: "68", day: 19, num: "77", name: "Combinations", difficulty: "Medium", topic: "Backtracking", link: "https://leetcode.com/problems/combinations/", companies: "Amazon, MS, Google" },
  // Day 20
  { id: "69", day: 20, num: "79", name: "Word Search", difficulty: "Medium", topic: "Backtracking", link: "https://leetcode.com/problems/word-search/", companies: "Amazon, JPM, GS, MS" },
  { id: "70", day: 20, num: "39", name: "Combination Sum", difficulty: "Medium", topic: "Backtracking", link: "https://leetcode.com/problems/combination-sum/", companies: "Amazon, Google, GS" },
  { id: "71", day: 20, num: "51", name: "N-Queens", difficulty: "Hard", topic: "Backtracking", link: "https://leetcode.com/problems/n-queens/", companies: "Google, Amazon, GS" },
  // Day 21
  { id: "72", day: 21, num: "104", name: "Maximum Depth of Binary Tree", difficulty: "Easy", topic: "Trees", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", companies: "Amazon, JPM, MS" },
  { id: "73", day: 21, num: "543", name: "Diameter of Binary Tree", difficulty: "Easy", topic: "Trees", link: "https://leetcode.com/problems/diameter-of-binary-tree/", companies: "Amazon, GS, Google" },
  { id: "74", day: 21, num: "112", name: "Path Sum", difficulty: "Easy", topic: "Trees", link: "https://leetcode.com/problems/path-sum/", companies: "Amazon, MS, JPM" },
  { id: "75", day: 21, num: "124", name: "Binary Tree Maximum Path Sum", difficulty: "Hard", topic: "Trees", link: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", companies: "GS, Google, Amazon, JPM" },
  // Day 22
  { id: "76", day: 22, num: "102", name: "Binary Tree Level Order Traversal", difficulty: "Medium", topic: "Trees", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/", companies: "Amazon, JPM, GS, MS" },
  { id: "77", day: 22, num: "103", name: "Binary Tree Zigzag Level Order", difficulty: "Medium", topic: "Trees", link: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", companies: "Amazon, MS, GS" },
  { id: "78", day: 22, num: "199", name: "Binary Tree Right Side View", difficulty: "Medium", topic: "Trees", link: "https://leetcode.com/problems/binary-tree-right-side-view/", companies: "Amazon, Meta, JPM" },
  // Day 23
  { id: "79", day: 23, num: "700", name: "Search in a Binary Search Tree", difficulty: "Easy", topic: "BST", link: "https://leetcode.com/problems/search-in-a-binary-search-tree/", companies: "Amazon, JPM" },
  { id: "80", day: 23, num: "98", name: "Validate Binary Search Tree", difficulty: "Medium", topic: "BST", link: "https://leetcode.com/problems/validate-binary-search-tree/", companies: "Amazon, GS, JPM, MS" },
  { id: "81", day: 23, num: "235", name: "LCA of BST", difficulty: "Medium", topic: "BST", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", companies: "Amazon, GS, JPM" },
  { id: "82", day: 23, num: "230", name: "Kth Smallest Element in BST", difficulty: "Medium", topic: "BST", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", companies: "GS, Amazon, Google" },
  // Day 24
  { id: "83", day: 24, num: "236", name: "LCA of Binary Tree", difficulty: "Medium", topic: "Trees", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", companies: "GS, JPM, Amazon, Google" },
  { id: "84", day: 24, num: "297", name: "Serialize and Deserialize BT", difficulty: "Hard", topic: "Trees", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", companies: "GS, Amazon, Google, MS" },
  { id: "85", day: 24, num: "105", name: "Construct BT from Preorder & Inorder", difficulty: "Medium", topic: "Trees", link: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", companies: "Amazon, Google, GS" },
  // Day 25
  { id: "86", day: 25, num: "200", name: "Number of Islands", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/number-of-islands/", companies: "JPM, GS, Amazon, Google, MS" },
  { id: "87", day: 25, num: "133", name: "Clone Graph", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/clone-graph/", companies: "Amazon, GS, MS" },
  { id: "88", day: 25, num: "695", name: "Max Area of Island", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/max-area-of-island/", companies: "Amazon, JPM, GS" },
  // Day 26
  { id: "89", day: 26, num: "127", name: "Word Ladder", difficulty: "Hard", topic: "Graphs", link: "https://leetcode.com/problems/word-ladder/", companies: "Amazon, GS, Google, JPM" },
  { id: "90", day: 26, num: "994", name: "Rotting Oranges", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/rotting-oranges/", companies: "Amazon, JPM, GS, MS" },
  { id: "91", day: 26, num: "286", name: "Walls and Gates", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/walls-and-gates/", companies: "Amazon, GS, MS" },
  // Day 27
  { id: "92", day: 27, num: "207", name: "Course Schedule", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/course-schedule/", companies: "Amazon, GS, JPM, Google" },
  { id: "93", day: 27, num: "210", name: "Course Schedule II", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/course-schedule-ii/", companies: "Amazon, GS, Google, JPM" },
  { id: "94", day: 27, num: "269", name: "Alien Dictionary", difficulty: "Hard", topic: "Graphs", link: "https://leetcode.com/problems/alien-dictionary/", companies: "GS, Google, Amazon, MS" },
  // Day 28
  { id: "95", day: 28, num: "323", name: "Number of Connected Components", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/", companies: "Amazon, GS, Google" },
  { id: "96", day: 28, num: "684", name: "Redundant Connection", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/redundant-connection/", companies: "Amazon, MS, JPM" },
  { id: "97", day: 28, num: "743", name: "Network Delay Time", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/network-delay-time/", companies: "Amazon, GS, Google, JPM" },
  // Day 29
  { id: "98", day: 29, num: "208", name: "Implement Trie", difficulty: "Medium", topic: "Trie", link: "https://leetcode.com/problems/implement-trie-prefix-tree/", companies: "GS, Amazon, Google, JPM" },
  { id: "99", day: 29, num: "211", name: "Design Add and Search Words", difficulty: "Medium", topic: "Trie", link: "https://leetcode.com/problems/design-add-and-search-words-data-structure/", companies: "Amazon, MS, GS" },
  { id: "100", day: 29, num: "212", name: "Word Search II", difficulty: "Hard", topic: "Trie", link: "https://leetcode.com/problems/word-search-ii/", companies: "GS, Google, Amazon" },
  // Day 30 - Revision
  { id: "101", day: 30, num: "84", name: "Largest Rectangle (revisit)", difficulty: "Hard", topic: "Stack", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/", companies: "GS, JPM" },
  { id: "102", day: 30, num: "23", name: "Merge K Sorted Lists (revisit)", difficulty: "Hard", topic: "Heaps", link: "https://leetcode.com/problems/merge-k-sorted-lists/", companies: "GS, JPM" },
  { id: "103", day: 30, num: "200", name: "Number of Islands (revisit)", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/number-of-islands/", companies: "JPM, Amazon" },
  { id: "104", day: 30, num: "207", name: "Course Schedule (revisit)", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/course-schedule/", companies: "GS, Amazon" },
  { id: "105", day: 30, num: "236", name: "LCA (revisit)", difficulty: "Medium", topic: "Trees", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", companies: "GS, Google" },
  // Day 31
  { id: "106", day: 31, num: "55", name: "Jump Game", difficulty: "Medium", topic: "Greedy", link: "https://leetcode.com/problems/jump-game/", companies: "Amazon, JPM, GS" },
  { id: "107", day: 31, num: "45", name: "Jump Game II", difficulty: "Medium", topic: "Greedy", link: "https://leetcode.com/problems/jump-game-ii/", companies: "Amazon, Google, GS" },
  { id: "108", day: 31, num: "435", name: "Non-overlapping Intervals", difficulty: "Medium", topic: "Greedy", link: "https://leetcode.com/problems/non-overlapping-intervals/", companies: "GS, Amazon, JPM" },
  { id: "109", day: 31, num: "763", name: "Partition Labels", difficulty: "Medium", topic: "Greedy", link: "https://leetcode.com/problems/partition-labels/", companies: "Amazon, Google" },
  // Day 32
  { id: "110", day: 32, num: "70", name: "Climbing Stairs", difficulty: "Easy", topic: "Dynamic Programming", link: "https://leetcode.com/problems/climbing-stairs/", companies: "Amazon, JPM, MS, GS" },
  { id: "111", day: 32, num: "198", name: "House Robber", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/house-robber/", companies: "Amazon, JPM, GS" },
  { id: "112", day: 32, num: "213", name: "House Robber II", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/house-robber-ii/", companies: "Amazon, MS, GS" },
  { id: "113", day: 32, num: "300", name: "Longest Increasing Subsequence", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/longest-increasing-subsequence/", companies: "GS, Amazon, Google, JPM" },
  // Day 33
  { id: "114", day: 33, num: "62", name: "Unique Paths", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/unique-paths/", companies: "Amazon, MS, JPM" },
  { id: "115", day: 33, num: "64", name: "Minimum Path Sum", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/minimum-path-sum/", companies: "Amazon, GS, JPM" },
  { id: "116", day: 33, num: "72", name: "Edit Distance", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/edit-distance/", companies: "GS, Amazon, Google, MS" },
  // Day 34
  { id: "117", day: 34, num: "1143", name: "Longest Common Subsequence", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/longest-common-subsequence/", companies: "GS, Google, Amazon, JPM" },
  { id: "118", day: 34, num: "516", name: "Longest Palindromic Subsequence", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/longest-palindromic-subsequence/", companies: "GS, Amazon" },
  { id: "119", day: 34, num: "10", name: "Regular Expression Matching", difficulty: "Hard", topic: "Dynamic Programming", link: "https://leetcode.com/problems/regular-expression-matching/", companies: "GS, Google, Amazon" },
  // Day 35
  { id: "120", day: 35, num: "322", name: "Coin Change", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/coin-change/", companies: "Amazon, GS, JPM, Google" },
  { id: "121", day: 35, num: "518", name: "Coin Change II", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/coin-change-ii/", companies: "Amazon, GS, MS" },
  { id: "122", day: 35, num: "416", name: "Partition Equal Subset Sum", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/partition-equal-subset-sum/", companies: "Amazon, GS, Google, JPM" },
  // Day 36
  { id: "123", day: 36, num: "309", name: "Buy & Sell Stock with Cooldown", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/", companies: "Amazon, GS, JPM" },
  { id: "124", day: 36, num: "312", name: "Burst Balloons", difficulty: "Hard", topic: "Dynamic Programming", link: "https://leetcode.com/problems/burst-balloons/", companies: "GS, Google, Amazon" },
  { id: "125", day: 36, num: "139", name: "Word Break", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/word-break/", companies: "Amazon, MS, GS, JPM" },
  // Day 37
  { id: "126", day: 37, num: "136", name: "Single Number", difficulty: "Easy", topic: "Bit Manipulation", link: "https://leetcode.com/problems/single-number/", companies: "Amazon, JPM, MS" },
  { id: "127", day: 37, num: "191", name: "Number of 1 Bits", difficulty: "Easy", topic: "Bit Manipulation", link: "https://leetcode.com/problems/number-of-1-bits/", companies: "Amazon, MS, JPM" },
  { id: "128", day: 37, num: "338", name: "Counting Bits", difficulty: "Easy", topic: "Bit Manipulation", link: "https://leetcode.com/problems/counting-bits/", companies: "Amazon, GS" },
  { id: "129", day: 37, num: "268", name: "Missing Number", difficulty: "Easy", topic: "Bit Manipulation", link: "https://leetcode.com/problems/missing-number/", companies: "JPM, GS, Amazon, MS" },
  // Day 38
  { id: "130", day: 38, num: "307", name: "Range Sum Query - Mutable", difficulty: "Medium", topic: "Advanced DS", link: "https://leetcode.com/problems/range-sum-query-mutable/", companies: "GS, Google, Amazon" },
  { id: "131", day: 38, num: "315", name: "Count of Smaller Numbers (revisit)", difficulty: "Hard", topic: "Advanced DS", link: "https://leetcode.com/problems/count-of-smaller-numbers-after-self/", companies: "GS, Google" },
  // Day 39
  { id: "132", day: 39, num: "85", name: "Maximal Rectangle", difficulty: "Hard", topic: "Advanced DS", link: "https://leetcode.com/problems/maximal-rectangle/", companies: "GS, Amazon, Google" },
  { id: "133", day: 39, num: "407", name: "Trapping Rain Water II", difficulty: "Hard", topic: "Graphs", link: "https://leetcode.com/problems/trapping-rain-water-ii/", companies: "GS, Google" },
  { id: "134", day: 39, num: "329", name: "Longest Increasing Path in Matrix", difficulty: "Hard", topic: "Graphs", link: "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/", companies: "GS, Amazon, Google" },
  // Day 40
  { id: "135", day: 40, num: "480", name: "Sliding Window Median", difficulty: "Hard", topic: "Advanced DS", link: "https://leetcode.com/problems/sliding-window-median/", companies: "GS, Google" },
  { id: "136", day: 40, num: "1312", name: "Minimum Insertions to Make Palindrome", difficulty: "Hard", topic: "Dynamic Programming", link: "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/", companies: "GS, Amazon" },
  { id: "137", day: 40, num: "87", name: "Scramble String", difficulty: "Hard", topic: "Dynamic Programming", link: "https://leetcode.com/problems/scramble-string/", companies: "GS, Google" },
  // Days 41-50 OA Simulations
  { id: "138", day: 41, num: "560", name: "Subarray Sum Equals K (OA)", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/subarray-sum-equals-k/", companies: "JPMorgan" },
  { id: "139", day: 41, num: "56", name: "Merge Intervals (OA)", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/merge-intervals/", companies: "JPMorgan" },
  { id: "140", day: 41, num: "198", name: "House Robber (OA)", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/house-robber/", companies: "JPMorgan" },
  { id: "141", day: 41, num: "238", name: "Product of Array Except Self (OA)", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/product-of-array-except-self/", companies: "JPMorgan" },
  { id: "142", day: 42, num: "42", name: "Trapping Rain Water (GS OA)", difficulty: "Hard", topic: "Two Pointers", link: "https://leetcode.com/problems/trapping-rain-water/", companies: "Goldman Sachs" },
  { id: "143", day: 42, num: "295", name: "Find Median from Data Stream (GS OA)", difficulty: "Hard", topic: "Heaps", link: "https://leetcode.com/problems/find-median-from-data-stream/", companies: "Goldman Sachs" },
  { id: "144", day: 42, num: "1143", name: "LCS (GS OA)", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/longest-common-subsequence/", companies: "Goldman Sachs" },
  { id: "145", day: 43, num: "46", name: "Permutations (MS OA)", difficulty: "Medium", topic: "Backtracking", link: "https://leetcode.com/problems/permutations/", companies: "Morgan Stanley" },
  { id: "146", day: 43, num: "102", name: "Level Order Traversal (MS OA)", difficulty: "Medium", topic: "Trees", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/", companies: "Morgan Stanley" },
  { id: "147", day: 43, num: "322", name: "Coin Change (MS OA)", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/coin-change/", companies: "Morgan Stanley" },
  { id: "148", day: 43, num: "23", name: "Merge K Sorted Lists (MS OA)", difficulty: "Hard", topic: "Heaps", link: "https://leetcode.com/problems/merge-k-sorted-lists/", companies: "Morgan Stanley" },
  { id: "149", day: 44, num: "1", name: "Two Sum (Speed)", difficulty: "Easy", topic: "Arrays", link: "https://leetcode.com/problems/two-sum/", companies: "All" },
  { id: "150", day: 44, num: "3", name: "Longest Substring No Repeat (Speed)", difficulty: "Medium", topic: "Sliding Window", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", companies: "All" },
  { id: "151", day: 44, num: "15", name: "3Sum (Speed)", difficulty: "Medium", topic: "Two Pointers", link: "https://leetcode.com/problems/3sum/", companies: "All" },
  { id: "152", day: 44, num: "53", name: "Maximum Subarray (Speed)", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/maximum-subarray/", companies: "All" },
  { id: "153", day: 44, num: "200", name: "Number of Islands (Speed)", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/number-of-islands/", companies: "All" },
  { id: "154", day: 45, num: "98", name: "Validate BST (Mock)", difficulty: "Medium", topic: "BST", link: "https://leetcode.com/problems/validate-binary-search-tree/", companies: "GS, JPM" },
  { id: "155", day: 45, num: "297", name: "Serialize/Deserialize BT (Mock)", difficulty: "Hard", topic: "Trees", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", companies: "GS, Amazon" },
  { id: "156", day: 46, num: "207", name: "Course Schedule (Pattern Check)", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/course-schedule/", companies: "GS, JPM" },
  { id: "157", day: 46, num: "416", name: "Partition Equal Subset Sum (Pattern Check)", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/partition-equal-subset-sum/", companies: "GS, Amazon" },
  { id: "158", day: 46, num: "84", name: "Largest Rectangle (Pattern Check)", difficulty: "Hard", topic: "Stack", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/", companies: "GS, JPM" },
  { id: "159", day: 46, num: "76", name: "Min Window Substring (Pattern Check)", difficulty: "Hard", topic: "Sliding Window", link: "https://leetcode.com/problems/minimum-window-substring/", companies: "GS, Google" },
  { id: "160", day: 47, num: "739", name: "Daily Temperatures (DB OA)", difficulty: "Medium", topic: "Stack", link: "https://leetcode.com/problems/daily-temperatures/", companies: "Barclays, DB" },
  { id: "161", day: 47, num: "300", name: "LIS (DB OA)", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/longest-increasing-subsequence/", companies: "Barclays, DB" },
  { id: "162", day: 47, num: "62", name: "Unique Paths (DB OA)", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/unique-paths/", companies: "Barclays, DB" },
  { id: "163", day: 47, num: "435", name: "Non-overlapping Intervals (DB OA)", difficulty: "Medium", topic: "Greedy", link: "https://leetcode.com/problems/non-overlapping-intervals/", companies: "Barclays, DB" },
  { id: "164", day: 48, num: "127", name: "Word Ladder (Mock II)", difficulty: "Hard", topic: "Graphs", link: "https://leetcode.com/problems/word-ladder/", companies: "GS, Amazon, Google" },
  { id: "165", day: 48, num: "139", name: "Word Break (Mock II)", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/word-break/", companies: "GS, Amazon, MS" },
  { id: "166", day: 49, num: "54", name: "Spiral Matrix (Citi OA)", difficulty: "Medium", topic: "Arrays", link: "https://leetcode.com/problems/spiral-matrix/", companies: "Citi, WF, BofA" },
  { id: "167", day: 49, num: "64", name: "Min Path Sum (Citi OA)", difficulty: "Medium", topic: "Dynamic Programming", link: "https://leetcode.com/problems/minimum-path-sum/", companies: "Citi, WF, BofA" },
  { id: "168", day: 49, num: "994", name: "Rotting Oranges (Citi OA)", difficulty: "Medium", topic: "Graphs", link: "https://leetcode.com/problems/rotting-oranges/", companies: "Citi, WF, BofA" },
  { id: "169", day: 49, num: "136", name: "Single Number (Citi OA)", difficulty: "Easy", topic: "Bit Manipulation", link: "https://leetcode.com/problems/single-number/", companies: "Citi, WF, BofA" },
  { id: "170", day: 50, num: "42", name: "Trapping Rain Water (Finale)", difficulty: "Hard", topic: "Two Pointers", link: "https://leetcode.com/problems/trapping-rain-water/", companies: "GS, JPM" },
  { id: "171", day: 50, num: "212", name: "Word Search II (Finale)", difficulty: "Hard", topic: "Trie", link: "https://leetcode.com/problems/word-search-ii/", companies: "GS, Google" },
  { id: "172", day: 50, num: "312", name: "Burst Balloons (Finale)", difficulty: "Hard", topic: "Dynamic Programming", link: "https://leetcode.com/problems/burst-balloons/", companies: "GS, Google" },
  { id: "173", day: 50, num: "295", name: "Median from Stream (Finale)", difficulty: "Hard", topic: "Heaps", link: "https://leetcode.com/problems/find-median-from-data-stream/", companies: "GS, JPM" },
  { id: "174", day: 50, num: "269", name: "Alien Dictionary (Finale)", difficulty: "Hard", topic: "Graphs", link: "https://leetcode.com/problems/alien-dictionary/", companies: "GS, Google" },
];

const TOPICS = ["Arrays","Strings","Hashing","Two Pointers","Sliding Window","Binary Search","Sorting","Linked Lists","Stack","Queue","Heaps","Recursion","Backtracking","Trees","BST","Graphs","Trie","Greedy","Dynamic Programming","Bit Manipulation","Advanced DS"];

const TOPIC_ICONS = {
  Arrays: "⬜", Strings: "🔡", Hashing: "#️⃣", "Two Pointers": "👆", "Sliding Window": "🪟",
  "Binary Search": "🔍", Sorting: "📊", "Linked Lists": "🔗", Stack: "📚", Queue: "🎯",
  Heaps: "⛰️", Recursion: "🔄", Backtracking: "↩️", Trees: "🌲", BST: "🌳", Graphs: "🕸️",
  Trie: "🌿", Greedy: "💰", "Dynamic Programming": "🧮", "Bit Manipulation": "💻", "Advanced DS": "🔬"
};

const DIFF_COLORS = { Easy: "#22c55e", Medium: "#f59e0b", Hard: "#ef4444" };

// ─── UTILS ───────────────────────────────────────────────────────────────────
function getTodayStr() { return new Date().toISOString().slice(0, 10); }
function getDateStr(d) { return new Date(d).toISOString().slice(0, 10); }

// ─── HOOKS ───────────────────────────────────────────────────────────────────
function useLocalStorage(key, init) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init; }
    catch { return init; }
  });
  const set = useCallback((val) => {
    setV(prev => {
      const next = typeof val === "function" ? val(prev) : val;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [key]);
  return [v, set];
}

// ─── ANIMATED COUNTER ───────────────────────────────────────────────────────
function Counter({ value, duration = 600 }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    let start = 0, startTime = null;
    const animate = (ts) => {
      if (!startTime) startTime = ts;
      const prog = Math.min((ts - startTime) / duration, 1);
      setDisplay(Math.floor(prog * value));
      if (prog < 1) ref.current = requestAnimationFrame(animate);
    };
    ref.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(ref.current);
  }, [value, duration]);
  return <span>{display}</span>;
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [completed, setCompleted] = useLocalStorage("dsa_completed", {});
  const [notes, setNotes] = useLocalStorage("dsa_notes", {});
  const [dailyActivity, setDailyActivity] = useLocalStorage("dsa_activity", {});
  const [dailyGoal, setDailyGoal] = useLocalStorage("dsa_daily_goal", 3);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [search, setSearch] = useState("");
  const [filterDiff, setFilterDiff] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterTopic, setFilterTopic] = useState("All");
  const [noteOpen, setNoteOpen] = useState(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [toast, setToast] = useState(null);
  const [expandedDay, setExpandedDay] = useState(null);

  const totalQ = DSA_QUESTIONS.length;
  const completedIds = Object.keys(completed).filter(k => completed[k]);
  const completedCount = completedIds.length;
  const pct = Math.round((completedCount / totalQ) * 100);

  // Streaks
  const streak = (() => {
    let s = 0, d = new Date();
    while (true) {
      const str = getDateStr(d);
      if (!dailyActivity[str] || dailyActivity[str] === 0) break;
      s++; d.setDate(d.getDate() - 1);
    }
    return s;
  })();

  const longestStreak = (() => {
    const days = Object.keys(dailyActivity).filter(k => dailyActivity[k] > 0).sort();
    let best = 0, cur = 0, prev = null;
    days.forEach(d => {
      if (prev) {
        const diff = (new Date(d) - new Date(prev)) / 86400000;
        cur = diff === 1 ? cur + 1 : 1;
      } else cur = 1;
      best = Math.max(best, cur);
      prev = d;
    });
    return best;
  })();

  // Today's goal
  const todayDone = dailyActivity[getTodayStr()] || 0;
  const goalPct = Math.min(100, Math.round((todayDone / dailyGoal) * 100));

  // Revision queue
  const revisionQueue = (() => {
    const intervals = [1, 3, 7, 14];
    const today = new Date(getTodayStr());
    return DSA_QUESTIONS.filter(q => {
      if (!completed[q.id]) return false;
      const solvedDate = completed[q.id + "_date"];
      if (!solvedDate) return false;
      const diff = Math.round((today - new Date(solvedDate)) / 86400000);
      return intervals.includes(diff);
    });
  })();

  // Activity timeline
  const [timeline, setTimeline] = useLocalStorage("dsa_timeline", []);

  // Daily quote
  const quoteIdx = new Date().getDate() % MOTIVATIONAL_QUOTES.length;
  const dailyQuote = MOTIVATIONAL_QUOTES[quoteIdx];

  // Achievements unlocked
  const stats = { completed: completedCount, streak };
  const unlockedAchievements = ACHIEVEMENTS.filter(a => a.req(stats));

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const toggleQuestion = (q) => {
    const wasCompleted = !!completed[q.id];
    setCompleted(prev => {
      const next = { ...prev };
      if (wasCompleted) {
        delete next[q.id];
        delete next[q.id + "_date"];
      } else {
        next[q.id] = true;
        next[q.id + "_date"] = getTodayStr();
      }
      return next;
    });
    if (!wasCompleted) {
      setDailyActivity(prev => ({ ...prev, [getTodayStr()]: (prev[getTodayStr()] || 0) + 1 }));
      setTimeline(prev => [{ id: Date.now(), msg: `Solved ${q.name}`, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 20));
      showToast(`✅ ${q.name} solved!`);
    }
  };

  // Topic stats
  const topicStats = TOPICS.map(t => {
    const qs = DSA_QUESTIONS.filter(q => q.topic === t);
    const done = qs.filter(q => completed[q.id]).length;
    const easy = qs.filter(q => q.difficulty === "Easy").length;
    const med = qs.filter(q => q.difficulty === "Medium").length;
    const hard = qs.filter(q => q.difficulty === "Hard").length;
    return { topic: t, total: qs.length, done, pct: qs.length ? Math.round((done / qs.length) * 100) : 0, easy, med, hard };
  });

  const mostActive = topicStats.reduce((a, b) => b.done > a.done ? b : a, topicStats[0]);
  const weakest = topicStats.filter(t => t.total > 0).reduce((a, b) => (b.pct < a.pct ? b : a), topicStats[0]);
  const avgPerDay = (() => {
    const days = Object.keys(dailyActivity).filter(d => dailyActivity[d] > 0);
    return days.length ? (completedCount / days.length).toFixed(1) : 0;
  })();

  // Heatmap (last 91 days = 13 weeks)
  const heatmapData = (() => {
    const days = [];
    for (let i = 90; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const str = getDateStr(d);
      days.push({ date: str, count: dailyActivity[str] || 0, day: d.getDay() });
    }
    return days;
  })();

  // Filtered questions
  const filteredQ = DSA_QUESTIONS.filter(q => {
    if (search && !q.name.toLowerCase().includes(search.toLowerCase()) && !q.topic.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterDiff !== "All" && q.difficulty !== filterDiff) return false;
    if (filterStatus === "Completed" && !completed[q.id]) return false;
    if (filterStatus === "Incomplete" && completed[q.id]) return false;
    if (filterTopic !== "All" && q.topic !== filterTopic) return false;
    return true;
  });

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "⚡" },
    { id: "roadmap", label: "Roadmap", icon: "🗺️" },
    { id: "questions", label: "Questions", icon: "📝" },
    { id: "revision", label: "Revise", icon: "🔄" },
    { id: "insights", label: "Insights", icon: "📊" },
    { id: "achievements", label: "Badges", icon: "🏆" },
  ];

  return (
    <div style={{
      minHeight: "100vh", background: "#050a15", color: "#e2e8f0",
      fontFamily: "'Sora', 'Plus Jakarta Sans', sans-serif", position: "relative", overflowX: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #0d1525; } ::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 2px; }
        .glass { background: rgba(13,21,38,0.7); backdrop-filter: blur(16px); border: 1px solid rgba(56,139,253,0.12); border-radius: 16px; }
        .card-hover { transition: all 0.2s; cursor: pointer; } .card-hover:hover { border-color: rgba(56,139,253,0.35) !important; transform: translateY(-2px); }
        .btn { padding: 8px 18px; border-radius: 8px; border: none; cursor: pointer; font-family: 'Sora', sans-serif; font-weight: 600; font-size: 13px; transition: all 0.18s; }
        .btn-primary { background: linear-gradient(135deg, #1e40af, #3b82f6); color: white; } .btn-primary:hover { opacity: 0.85; transform: scale(1.02); }
        .btn-ghost { background: rgba(56,139,253,0.08); color: #60a5fa; border: 1px solid rgba(56,139,253,0.2); } .btn-ghost:hover { background: rgba(56,139,253,0.15); }
        .diff-easy { background: rgba(34,197,94,0.15); color: #4ade80; border: 1px solid rgba(34,197,94,0.3); padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; }
        .diff-medium { background: rgba(245,158,11,0.15); color: #fbbf24; border: 1px solid rgba(245,158,11,0.3); padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; }
        .diff-hard { background: rgba(239,68,68,0.15); color: #f87171; border: 1px solid rgba(239,68,68,0.3); padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.05); } }
        @keyframes glow { 0%,100% { box-shadow:0 0 10px rgba(56,139,253,0.3); } 50% { box-shadow:0 0 25px rgba(56,139,253,0.6); } }
        .fade-in { animation: fadeIn 0.4s ease; }
        input, textarea { font-family: 'Sora', sans-serif; }
        input[type=range] { accent-color: #3b82f6; }
        .mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      {/* Background glow */}
      <div style={{ position: "fixed", top: -200, left: "30%", width: 700, height: 700, background: "radial-gradient(circle, rgba(29,78,216,0.08) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: -200, right: "10%", width: 500, height: 500, background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", bottom: 24, right: 24, background: "linear-gradient(135deg,#1e40af,#4f46e5)", color: "white", padding: "12px 20px", borderRadius: 12, fontWeight: 600, fontSize: 14, zIndex: 9999, animation: "fadeIn 0.3s ease", boxShadow: "0 8px 32px rgba(59,130,246,0.4)" }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(5,10,21,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(56,139,253,0.1)", padding: "0 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#1e40af,#7c3aed)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, animation: "glow 3s ease-in-out infinite" }}>⚡</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, background: "linear-gradient(90deg,#60a5fa,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>DSA Command Center</div>
              <div style={{ fontSize: 10, color: "#475569", fontWeight: 500 }}>50 Days · 150+ Problems · 1 Offer</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: "#64748b" }}>🔥 {streak} day streak</span>
            <span style={{ background: "linear-gradient(135deg,#1e40af,#4f46e5)", color: "white", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{pct}% Done</span>
          </div>
        </div>
        {/* Nav */}
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", gap: 2, paddingBottom: 4, overflowX: "auto" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: "8px 14px", background: activeTab === t.id ? "rgba(59,130,246,0.15)" : "transparent", color: activeTab === t.id ? "#60a5fa" : "#64748b", border: "none", borderBottom: activeTab === t.id ? "2px solid #3b82f6" : "2px solid transparent", cursor: "pointer", fontFamily: "'Sora',sans-serif", fontWeight: 600, fontSize: 12, borderRadius: "4px 4px 0 0", whiteSpace: "nowrap", transition: "all 0.15s" }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px 24px 80px", position: "relative", zIndex: 1 }}>

        {/* ── DASHBOARD ── */}
        {activeTab === "dashboard" && (
          <div className="fade-in">
            {/* Quote card */}
            <div style={{ background: "linear-gradient(135deg, rgba(29,78,216,0.2), rgba(124,58,237,0.2))", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 16, padding: "20px 24px", marginBottom: 24, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontSize: 32 }}>💡</div>
              <div>
                <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 4, fontWeight: 500 }}>Daily Motivation</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0", fontStyle: "italic" }}>"{dailyQuote}"</div>
              </div>
            </div>

            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px,1fr))", gap: 16, marginBottom: 24 }}>
              {[
                { label: "Total", value: totalQ, icon: "📋", color: "#60a5fa" },
                { label: "Solved", value: completedCount, icon: "✅", color: "#4ade80" },
                { label: "Remaining", value: totalQ - completedCount, icon: "⏳", color: "#f59e0b" },
                { label: "Completion", value: pct, icon: "📈", suffix: "%", color: "#a78bfa" },
                { label: "Streak", value: streak, icon: "🔥", suffix: "d", color: "#fb923c" },
                { label: "Best Streak", value: longestStreak, icon: "👑", suffix: "d", color: "#fbbf24" },
              ].map(s => (
                <div key={s.label} className="glass" style={{ padding: "20px 16px", textAlign: "center", borderRadius: 16 }}>
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>
                    <Counter value={s.value} />{s.suffix || ""}
                  </div>
                  <div style={{ fontSize: 11, color: "#64748b", fontWeight: 600, marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="glass" style={{ padding: 24, marginBottom: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>Overall Progress</span>
                <span style={{ fontWeight: 800, color: "#60a5fa" }}>{completedCount}/{totalQ}</span>
              </div>
              <div style={{ background: "#0d1525", borderRadius: 8, height: 12, overflow: "hidden" }}>
                <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg,#1e40af,#7c3aed,#ec4899)", borderRadius: 8, transition: "width 1s ease" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 11, color: "#475569" }}>
                <span>Phase 1 (Day 1–14)</span><span>Phase 2 (15–30)</span><span>Phase 3 (31–40)</span><span>Phase 4 (41–50)</span>
              </div>
            </div>

            {/* Daily goal + Heatmap */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 20, marginBottom: 24 }}>
              {/* Daily goal */}
              <div className="glass" style={{ padding: 24 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>🎯 Daily Goal</div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <span style={{ fontSize: 12, color: "#64748b" }}>Target:</span>
                  <input type="range" min={1} max={10} value={dailyGoal} onChange={e => setDailyGoal(+e.target.value)} style={{ flex: 1 }} />
                  <span style={{ fontWeight: 800, color: "#60a5fa", minWidth: 16 }}>{dailyGoal}</span>
                </div>
                <div style={{ textAlign: "center", marginBottom: 12 }}>
                  <div style={{ fontSize: 36, fontWeight: 800, color: goalPct >= 100 ? "#4ade80" : "#60a5fa" }}>{todayDone}/{dailyGoal}</div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>solved today</div>
                </div>
                <div style={{ background: "#0d1525", borderRadius: 6, height: 8, overflow: "hidden" }}>
                  <div style={{ width: `${goalPct}%`, height: "100%", background: goalPct >= 100 ? "linear-gradient(90deg,#22c55e,#4ade80)" : "linear-gradient(90deg,#1e40af,#3b82f6)", transition: "width 0.8s ease", borderRadius: 6 }} />
                </div>
                <div style={{ fontSize: 11, color: "#64748b", marginTop: 8 }}>{Math.max(0, dailyGoal - todayDone)} remaining • {goalPct}% complete</div>
              </div>

              {/* Heatmap */}
              <div className="glass" style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>📅 Activity Heatmap</span>
                  <span style={{ fontSize: 11, color: "#64748b" }}>Last 13 weeks</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(13, 1fr)", gap: 3 }}>
                  {Array.from({ length: 13 }).map((_, week) =>
                    Array.from({ length: 7 }).map((_, day) => {
                      const idx = week * 7 + day;
                      const data = heatmapData[idx] || { count: 0 };
                      const intensity = data.count === 0 ? "#0d1525" : data.count <= 1 ? "#1e3a5f" : data.count <= 3 ? "#1e40af" : data.count <= 5 ? "#3b82f6" : "#60a5fa";
                      return (
                        <div key={idx} title={`${data.date}: ${data.count} solved`} style={{ width: "100%", aspectRatio: "1", background: intensity, borderRadius: 3, cursor: "default", transition: "transform 0.1s" }}
                          onMouseEnter={e => e.target.style.transform = "scale(1.3)"}
                          onMouseLeave={e => e.target.style.transform = "scale(1)"}
                        />
                      );
                    })
                  )}
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 12, fontSize: 10, color: "#475569", alignItems: "center" }}>
                  <span>Less</span>
                  {["#0d1525","#1e3a5f","#1e40af","#3b82f6","#60a5fa"].map(c => <div key={c} style={{ width: 10, height: 10, background: c, borderRadius: 2 }} />)}
                  <span>More</span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="glass" style={{ padding: 24 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>⏱️ Activity Timeline</div>
              {timeline.length === 0 ? (
                <div style={{ color: "#475569", fontSize: 13, textAlign: "center", padding: "20px 0" }}>No activity yet. Start solving questions!</div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {timeline.slice(0, 8).map(t => (
                    <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 12px", background: "rgba(56,139,253,0.05)", borderRadius: 8, fontSize: 12 }}>
                      <span style={{ color: "#4ade80" }}>✓</span>
                      <span style={{ flex: 1, color: "#cbd5e1" }}>{t.msg}</span>
                      <span style={{ color: "#475569", fontFamily: "'JetBrains Mono',monospace", fontSize: 11 }}>{t.time}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── ROADMAP ── */}
        {activeTab === "roadmap" && (
          <div className="fade-in">
            <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontWeight: 800, fontSize: 20 }}>Topic Roadmap</h2>
              <div style={{ fontSize: 12, color: "#64748b" }}>{topicStats.filter(t => t.pct === 100).length} / {TOPICS.length} topics mastered</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px,1fr))", gap: 16 }}>
              {topicStats.map(t => (
                <div key={t.topic} className="glass card-hover" style={{ padding: 20, cursor: "pointer", transition: "all 0.2s", borderColor: expandedTopic === t.topic ? "rgba(56,139,253,0.4)" : "" }} onClick={() => setExpandedTopic(expandedTopic === t.topic ? null : t.topic)}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                    <span style={{ fontSize: 22 }}>{TOPIC_ICONS[t.topic] || "📌"}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{t.topic}</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>{t.done}/{t.total} solved</div>
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: t.pct === 100 ? "#4ade80" : "#60a5fa" }}>{t.pct}%</div>
                  </div>
                  <div style={{ background: "#0d1525", borderRadius: 6, height: 6, overflow: "hidden", marginBottom: 10 }}>
                    <div style={{ width: `${t.pct}%`, height: "100%", background: t.pct === 100 ? "linear-gradient(90deg,#22c55e,#4ade80)" : "linear-gradient(90deg,#1e40af,#3b82f6)", transition: "width 0.8s ease", borderRadius: 6 }} />
                  </div>
                  <div style={{ display: "flex", gap: 8, fontSize: 11 }}>
                    <span style={{ color: "#4ade80" }}>E:{t.easy}</span>
                    <span style={{ color: "#fbbf24" }}>M:{t.med}</span>
                    <span style={{ color: "#f87171" }}>H:{t.hard}</span>
                  </div>
                  {/* Expanded */}
                  {expandedTopic === t.topic && (
                    <div style={{ marginTop: 16, borderTop: "1px solid rgba(56,139,253,0.1)", paddingTop: 16 }}>
                      {DSA_QUESTIONS.filter(q => q.topic === t.topic).map(q => (
                        <div key={q.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                          <input type="checkbox" checked={!!completed[q.id]} onChange={() => toggleQuestion(q)} style={{ accentColor: "#3b82f6", width: 14, height: 14 }} />
                          <span style={{ flex: 1, fontSize: 12, color: completed[q.id] ? "#475569" : "#cbd5e1", textDecoration: completed[q.id] ? "line-through" : "none" }}>{q.name}</span>
                          <span className={`diff-${q.difficulty.toLowerCase()}`}>{q.difficulty[0]}</span>
                          <a href={q.link} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} style={{ color: "#3b82f6", fontSize: 11, textDecoration: "none" }}>↗</a>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── QUESTIONS ── */}
        {activeTab === "questions" && (
          <div className="fade-in">
            {/* Search + Filters */}
            <div className="glass" style={{ padding: 20, marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search questions or topics..." style={{ flex: 1, minWidth: 200, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(56,139,253,0.2)", borderRadius: 8, padding: "8px 14px", color: "#e2e8f0", fontSize: 13 }} />
                {[["Status", filterStatus, setFilterStatus, ["All","Completed","Incomplete"]],
                  ["Diff", filterDiff, setFilterDiff, ["All","Easy","Medium","Hard"]],
                  ["Topic", filterTopic, setFilterTopic, ["All", ...TOPICS]]].map(([label, val, setVal, opts]) => (
                  <select key={label} value={val} onChange={e => setVal(e.target.value)} style={{ background: "#0d1525", border: "1px solid rgba(56,139,253,0.2)", borderRadius: 8, padding: "8px 12px", color: "#e2e8f0", fontSize: 12, cursor: "pointer" }}>
                    {opts.map(o => <option key={o}>{o}</option>)}
                  </select>
                ))}
                <span style={{ fontSize: 12, color: "#64748b" }}>{filteredQ.length} questions</span>
              </div>
            </div>

            {/* Group by day */}
            {Array.from(new Set(filteredQ.map(q => q.day))).map(day => {
              const dayQs = filteredQ.filter(q => q.day === day);
              const dayDone = dayQs.filter(q => completed[q.id]).length;
              return (
                <div key={day} className="glass" style={{ marginBottom: 12 }}>
                  <div style={{ padding: "14px 20px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", borderRadius: expandedDay === day ? "16px 16px 0 0" : 16 }} onClick={() => setExpandedDay(expandedDay === day ? null : day)}>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", color: "#60a5fa", fontSize: 12, fontWeight: 700, minWidth: 48 }}>Day {day}</span>
                    <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: "#cbd5e1" }}>{dayQs[0]?.topic}</span>
                    <span style={{ fontSize: 11, color: "#64748b" }}>{dayDone}/{dayQs.length}</span>
                    <div style={{ background: "#0d1525", borderRadius: 4, width: 60, height: 4 }}>
                      <div style={{ width: `${(dayDone/dayQs.length)*100}%`, height: "100%", background: "#3b82f6", borderRadius: 4 }} />
                    </div>
                    <span style={{ color: "#475569", fontSize: 14 }}>{expandedDay === day ? "▲" : "▼"}</span>
                  </div>
                  {expandedDay === day && (
                    <div style={{ borderTop: "1px solid rgba(56,139,253,0.1)" }}>
                      {dayQs.map(q => (
                        <div key={q.id} style={{ padding: "12px 20px", display: "flex", alignItems: "center", gap: 12, borderBottom: "1px solid rgba(255,255,255,0.03)", background: completed[q.id] ? "rgba(34,197,94,0.03)" : "transparent", transition: "background 0.2s" }}>
                          <input type="checkbox" checked={!!completed[q.id]} onChange={() => toggleQuestion(q)} style={{ accentColor: "#3b82f6", width: 16, height: 16, cursor: "pointer" }} />
                          <span className="mono" style={{ color: "#475569", fontSize: 11, minWidth: 40 }}>#{q.num}</span>
                          <span style={{ flex: 1, fontSize: 13, color: completed[q.id] ? "#475569" : "#e2e8f0", textDecoration: completed[q.id] ? "line-through" : "none", fontWeight: 500 }}>{q.name}</span>
                          <span className={`diff-${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                          <span style={{ fontSize: 11, color: "#334155", maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{q.companies}</span>
                          <button className="btn btn-ghost" style={{ padding: "4px 10px", fontSize: 11 }} onClick={() => { setNoteOpen(q.id); setNoteDraft(notes[q.id] || ""); }}>📝</button>
                          <a href={q.link} target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6", fontSize: 13, textDecoration: "none" }}>↗</a>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── REVISION ── */}
        {activeTab === "revision" && (
          <div className="fade-in">
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontWeight: 800, fontSize: 20, marginBottom: 6 }}>🔄 Revision Queue</h2>
              <p style={{ color: "#64748b", fontSize: 13 }}>Questions scheduled for revision based on spaced repetition (1, 3, 7, 14 days)</p>
            </div>
            {revisionQueue.length === 0 ? (
              <div className="glass" style={{ padding: 48, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
                <div style={{ fontWeight: 700, fontSize: 16, color: "#4ade80" }}>No revisions due today!</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 8 }}>Keep solving questions to build your revision queue.</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {revisionQueue.map(q => (
                  <div key={q.id} className="glass" style={{ padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 20 }}>🔄</span>
                    <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{q.name}</span>
                    <span className={`diff-${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                    <span style={{ fontSize: 11, color: "#475569" }}>{q.topic}</span>
                    <a href={q.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: 12, padding: "6px 14px" }}>Revise ↗</a>
                  </div>
                ))}
              </div>
            )}

            {/* Spaced repetition guide */}
            <div className="glass" style={{ padding: 24, marginTop: 24 }}>
              <div style={{ fontWeight: 700, marginBottom: 16, fontSize: 14 }}>📐 Spaced Repetition Schedule</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
                {[["1 Day", "🟢", "Fresh recall"], ["3 Days", "🟡", "Reinforce"], ["7 Days", "🔵", "Solidify"], ["14 Days", "🟣", "Long-term"]].map(([d, icon, desc]) => (
                  <div key={d} style={{ background: "rgba(56,139,253,0.06)", borderRadius: 12, padding: 16, textAlign: "center" }}>
                    <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#e2e8f0" }}>{d}</div>
                    <div style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── INSIGHTS ── */}
        {activeTab === "insights" && (
          <div className="fade-in">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16, marginBottom: 24 }}>
              {[
                { icon: "🔥", label: "Most Active Topic", value: mostActive.topic, sub: `${mostActive.done} solved`, color: "#fb923c" },
                { icon: "⚠️", label: "Weakest Topic", value: weakest.topic, sub: `${weakest.pct}% done`, color: "#f87171" },
                { icon: "📊", label: "Avg per Day", value: avgPerDay, sub: "questions/day", color: "#60a5fa" },
                { icon: "📅", label: "Days Active", value: Object.keys(dailyActivity).filter(d => dailyActivity[d] > 0).length, sub: "study days", color: "#4ade80" },
              ].map(s => (
                <div key={s.label} className="glass" style={{ padding: 24 }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
                  <div style={{ fontSize: 11, color: "#64748b", fontWeight: 600, marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "#475569", marginTop: 4 }}>{s.sub}</div>
                </div>
              ))}
            </div>

            {/* Topic progress bars */}
            <div className="glass" style={{ padding: 24, marginBottom: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Topic Breakdown</div>
              {topicStats.filter(t => t.total > 0).map(t => (
                <div key={t.topic} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
                    <span>{TOPIC_ICONS[t.topic]} {t.topic}</span>
                    <span style={{ color: t.pct === 100 ? "#4ade80" : "#60a5fa", fontWeight: 700 }}>{t.done}/{t.total}</span>
                  </div>
                  <div style={{ background: "#0d1525", borderRadius: 4, height: 6 }}>
                    <div style={{ width: `${t.pct}%`, height: "100%", background: t.pct === 100 ? "#22c55e" : t.pct > 50 ? "#3b82f6" : "#1e40af", borderRadius: 4, transition: "width 0.8s ease" }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Diff breakdown */}
            <div className="glass" style={{ padding: 24 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 20 }}>Difficulty Breakdown</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
                {[["Easy", "#22c55e", "#4ade80"], ["Medium", "#f59e0b", "#fbbf24"], ["Hard", "#ef4444", "#f87171"]].map(([diff, bg, text]) => {
                  const total = DSA_QUESTIONS.filter(q => q.difficulty === diff).length;
                  const done = DSA_QUESTIONS.filter(q => q.difficulty === diff && completed[q.id]).length;
                  return (
                    <div key={diff} style={{ background: `rgba(${diff === "Easy" ? "34,197,94" : diff === "Medium" ? "245,158,11" : "239,68,68"},0.08)`, border: `1px solid ${bg}30`, borderRadius: 12, padding: 20, textAlign: "center" }}>
                      <div style={{ fontSize: 28, fontWeight: 800, color: text }}>{done}</div>
                      <div style={{ fontSize: 24, color: "#475569" }}>/ {total}</div>
                      <div style={{ fontWeight: 700, color: text, marginTop: 8 }}>{diff}</div>
                      <div style={{ background: "#0d1525", borderRadius: 4, height: 4, marginTop: 12 }}>
                        <div style={{ width: `${total ? (done/total)*100 : 0}%`, height: "100%", background: bg, borderRadius: 4 }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── ACHIEVEMENTS ── */}
        {activeTab === "achievements" && (
          <div className="fade-in">
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontWeight: 800, fontSize: 20, marginBottom: 6 }}>🏆 Achievement Badges</h2>
              <p style={{ color: "#64748b", fontSize: 13 }}>{unlockedAchievements.length} / {ACHIEVEMENTS.length} unlocked</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))", gap: 16 }}>
              {ACHIEVEMENTS.map(a => {
                const unlocked = a.req(stats);
                return (
                  <div key={a.id} className="glass" style={{ padding: 28, textAlign: "center", opacity: unlocked ? 1 : 0.4, filter: unlocked ? "none" : "grayscale(1)", transition: "all 0.3s", animation: unlocked ? "glow 4s ease-in-out infinite" : "none" }}>
                    <div style={{ fontSize: 48, marginBottom: 12, animation: unlocked ? "pulse 2s ease-in-out infinite" : "none" }}>{a.icon}</div>
                    <div style={{ fontWeight: 800, fontSize: 15, color: unlocked ? "#e2e8f0" : "#475569", marginBottom: 6 }}>{a.title}</div>
                    <div style={{ fontSize: 12, color: "#64748b" }}>{a.desc}</div>
                    {unlocked && <div style={{ marginTop: 10, fontSize: 11, color: "#4ade80", fontWeight: 600 }}>✓ Unlocked</div>}
                  </div>
                );
              })}
            </div>

            {/* Data management */}
            <div className="glass" style={{ padding: 24, marginTop: 24 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>💾 Data Management</div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn btn-ghost" onClick={() => {
                  const data = { completed, notes, dailyActivity, dailyGoal, timeline };
                  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a"); a.href = url; a.download = "dsa-progress.json"; a.click();
                  showToast("📦 Progress exported!");
                }}>📤 Export Progress</button>
                <label className="btn btn-ghost" style={{ cursor: "pointer" }}>
                  📥 Import Progress
                  <input type="file" accept=".json" style={{ display: "none" }} onChange={e => {
                    const file = e.target.files[0]; if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      try {
                        const data = JSON.parse(ev.target.result);
                        if (data.completed) setCompleted(data.completed);
                        if (data.notes) setNotes(data.notes);
                        if (data.dailyActivity) setDailyActivity(data.dailyActivity);
                        if (data.timeline) setTimeline(data.timeline);
                        showToast("✅ Progress imported!");
                      } catch { showToast("❌ Invalid file"); }
                    };
                    reader.readAsText(file);
                  }} />
                </label>
                <button className="btn" style={{ background: "rgba(239,68,68,0.15)", color: "#f87171", border: "1px solid rgba(239,68,68,0.3)" }} onClick={() => {
                  if (confirm("Reset ALL progress? This cannot be undone.")) {
                    setCompleted({}); setNotes({}); setDailyActivity({}); setTimeline([]);
                    showToast("🗑️ Progress reset");
                  }
                }}>🗑️ Reset Progress</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Notes Modal */}
      {noteOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={() => setNoteOpen(null)}>
          <div className="glass" style={{ maxWidth: 560, width: "100%", padding: 28, borderRadius: 20 }} onClick={e => e.stopPropagation()}>
            {(() => {
              const q = DSA_QUESTIONS.find(x => x.id === noteOpen);
              return (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 16 }}>{q.name}</div>
                      <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{q.topic} • <span className={`diff-${q.difficulty.toLowerCase()}`}>{q.difficulty}</span></div>
                    </div>
                    <button onClick={() => setNoteOpen(null)} style={{ background: "none", border: "none", color: "#64748b", fontSize: 20, cursor: "pointer" }}>✕</button>
                  </div>
                  <textarea value={noteDraft} onChange={e => setNoteDraft(e.target.value)} placeholder="📝 Add your notes, interview tricks, common mistakes, key observations..." style={{ width: "100%", height: 180, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(56,139,253,0.2)", borderRadius: 10, padding: 16, color: "#e2e8f0", fontSize: 13, resize: "vertical" }} />
                  <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                    <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => { setNotes(prev => ({ ...prev, [noteOpen]: noteDraft })); setNoteOpen(null); showToast("📝 Note saved!"); }}>Save Notes</button>
                    <a href={q.link} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Open LeetCode ↗</a>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
