export interface Problem {
  id: number;
  title: string;
}

export interface Category {
  emoji: string;
  name: string;
  problems: Problem[];
}

export interface Section {
  title: string;
  color: string; // tailwind gradient from
  categories: Category[];
  highRoi: Problem[];
}

export const sections: Section[] = [
  // ─── IN-PLACE / ARRAY / LINKED LIST ───
  {
    title: "In-Place / Array / Linked List",
    color: "from-orange-500 to-red-600",
    categories: [
      {
        emoji: "🔥",
        name: "STRICT / CORE IN-PLACE (DO NOT SKIP)",
        problems: [
          { id: 41, title: "First Missing Positive" },
          { id: 48, title: "Rotate Image" },
          { id: 73, title: "Set Matrix Zeroes" },
          { id: 289, title: "Game of Life" },
          { id: 138, title: "Copy List with Random Pointer" },
          { id: 287, title: "Find the Duplicate Number" },
        ],
      },
      {
        emoji: "⚖️",
        name: "ARRAY IN-PLACE (INDEX / SWAP / SIGN)",
        problems: [
          { id: 268, title: "Missing Number" },
          { id: 448, title: "Find All Numbers Disappeared in an Array" },
          { id: 442, title: "Find All Duplicates in an Array" },
          { id: 645, title: "Set Mismatch" },
          { id: 75, title: "Sort Colors" },
          { id: 189, title: "Rotate Array" },
        ],
      },
      {
        emoji: "🔁",
        name: "TWO-POINTER / OVERWRITE IN-PLACE",
        problems: [
          { id: 26, title: "Remove Duplicates from Sorted Array" },
          { id: 27, title: "Remove Element" },
          { id: 80, title: "Remove Duplicates from Sorted Array II" },
          { id: 283, title: "Move Zeroes" },
          { id: 88, title: "Merge Sorted Array" },
          { id: 977, title: "Squares of a Sorted Array" },
        ],
      },
      {
        emoji: "🔄",
        name: "REVERSAL / ROTATION",
        problems: [
          { id: 151, title: "Reverse Words in a String" },
          { id: 344, title: "Reverse String" },
          { id: 541, title: "Reverse String II" },
          { id: 186, title: "Reverse Words in a String II" },
          { id: 189, title: "Rotate Array" },
        ],
      },
      {
        emoji: "🧱",
        name: "MATRIX IN-PLACE",
        problems: [
          { id: 48, title: "Rotate Image" },
          { id: 73, title: "Set Matrix Zeroes" },
          { id: 289, title: "Game of Life" },
          { id: 54, title: "Spiral Matrix" },
          { id: 240, title: "Search a 2D Matrix II" },
        ],
      },
      {
        emoji: "🔗",
        name: "LINKED LIST (POINTER-ONLY)",
        problems: [
          { id: 206, title: "Reverse Linked List" },
          { id: 92, title: "Reverse Linked List II" },
          { id: 24, title: "Swap Nodes in Pairs" },
          { id: 19, title: "Remove Nth Node From End of List" },
          { id: 143, title: "Reorder List" },
          { id: 234, title: "Palindrome Linked List" },
          { id: 138, title: "Copy List with Random Pointer" },
        ],
      },
    ],
    highRoi: [
      { id: 41, title: "First Missing Positive" },
      { id: 448, title: "Find All Numbers Disappeared in an Array" },
      { id: 442, title: "Find All Duplicates in an Array" },
      { id: 75, title: "Sort Colors" },
      { id: 189, title: "Rotate Array" },
      { id: 48, title: "Rotate Image" },
      { id: 73, title: "Set Matrix Zeroes" },
      { id: 287, title: "Find the Duplicate Number" },
      { id: 206, title: "Reverse Linked List" },
      { id: 138, title: "Copy List with Random Pointer" },
    ],
  },
  // ─── SORTING ───
  {
    title: "Sorting",
    color: "from-violet-500 to-purple-600",
    categories: [
      {
        emoji: "🔥",
        name: "CORE SORTING (FOUNDATIONAL – MUST DO)",
        problems: [
          { id: 912, title: "Sort an Array" },
          { id: 148, title: "Sort List" },
          { id: 147, title: "Insertion Sort List" },
          { id: 75, title: "Sort Colors" },
          { id: 169, title: "Majority Element" },
          { id: 215, title: "Kth Largest Element in an Array" },
        ],
      },
      {
        emoji: "⚖️",
        name: "PARTITION / QUICKSELECT / HEAP BASED",
        problems: [
          { id: 215, title: "Kth Largest Element in an Array" },
          { id: 347, title: "Top K Frequent Elements" },
          { id: 973, title: "K Closest Points to Origin" },
          { id: 324, title: "Wiggle Sort II" },
          { id: 692, title: "Top K Frequent Words" },
          { id: 451, title: "Sort Characters By Frequency" },
        ],
      },
      {
        emoji: "🔁",
        name: "MERGE SORT / DIVIDE & CONQUER",
        problems: [
          { id: 148, title: "Sort List" },
          { id: 912, title: "Sort an Array" },
          { id: 493, title: "Reverse Pairs" },
          { id: 315, title: "Count of Smaller Numbers After Self" },
          { id: 327, title: "Count of Range Sum" },
          { id: 23, title: "Merge k Sorted Lists" },
        ],
      },
      {
        emoji: "🧮",
        name: "COUNTING / BUCKET / RADIX SORT",
        problems: [
          { id: 75, title: "Sort Colors" },
          { id: 274, title: "H-Index" },
          { id: 451, title: "Sort Characters By Frequency" },
          { id: 347, title: "Top K Frequent Elements" },
          { id: 164, title: "Maximum Gap" },
          { id: 692, title: "Top K Frequent Words" },
        ],
      },
      {
        emoji: "🔀",
        name: "CUSTOM COMPARATOR / INTERVAL SORTING",
        problems: [
          { id: 56, title: "Merge Intervals" },
          { id: 57, title: "Insert Interval" },
          { id: 252, title: "Meeting Rooms" },
          { id: 253, title: "Meeting Rooms II" },
          { id: 435, title: "Non-overlapping Intervals" },
          { id: 452, title: "Minimum Number of Arrows to Burst Balloons" },
          { id: 1029, title: "Two City Scheduling" },
          { id: 406, title: "Queue Reconstruction by Height" },
        ],
      },
      {
        emoji: "🧠",
        name: "SORTING + GREEDY / LOGIC",
        problems: [
          { id: 135, title: "Candy" },
          { id: 179, title: "Largest Number" },
          { id: 330, title: "Patching Array" },
          { id: 948, title: "Bag of Tokens" },
          { id: 455, title: "Assign Cookies" },
          { id: 881, title: "Boats to Save People" },
          { id: 870, title: "Advantage Shuffle" },
        ],
      },
      {
        emoji: "🧱",
        name: "SORTING MATRICES / 2D",
        problems: [
          { id: 48, title: "Rotate Image" },
          { id: 54, title: "Spiral Matrix" },
          { id: 74, title: "Search a 2D Matrix" },
          { id: 240, title: "Search a 2D Matrix II" },
          { id: 378, title: "Kth Smallest Element in a Sorted Matrix" },
        ],
      },
      {
        emoji: "🔗",
        name: "LINKED LIST SORTING",
        problems: [
          { id: 148, title: "Sort List" },
          { id: 147, title: "Insertion Sort List" },
          { id: 23, title: "Merge k Sorted Lists" },
          { id: 21, title: "Merge Two Sorted Lists" },
        ],
      },
    ],
    highRoi: [
      { id: 912, title: "Sort an Array" },
      { id: 148, title: "Sort List" },
      { id: 75, title: "Sort Colors" },
      { id: 215, title: "Kth Largest Element in an Array" },
      { id: 347, title: "Top K Frequent Elements" },
      { id: 56, title: "Merge Intervals" },
      { id: 179, title: "Largest Number" },
      { id: 451, title: "Sort Characters By Frequency" },
      { id: 406, title: "Queue Reconstruction by Height" },
      { id: 164, title: "Maximum Gap" },
    ],
  },
  // ─── BINARY SEARCH ───
  {
    title: "Binary Search",
    color: "from-emerald-500 to-teal-600",
    categories: [
      {
        emoji: "🔥",
        name: "CORE BINARY SEARCH (ABSOLUTE MUST)",
        problems: [
          { id: 704, title: "Binary Search" },
          { id: 35, title: "Search Insert Position" },
          { id: 34, title: "Find First and Last Position of Element in Sorted Array" },
          { id: 33, title: "Search in Rotated Sorted Array" },
          { id: 81, title: "Search in Rotated Sorted Array II" },
          { id: 153, title: "Find Minimum in Rotated Sorted Array" },
          { id: 154, title: "Find Minimum in Rotated Sorted Array II" },
          { id: 162, title: "Find Peak Element" },
        ],
      },
      {
        emoji: "⚖️",
        name: "ROTATED / MODIFIED BINARY SEARCH",
        problems: [
          { id: 33, title: "Search in Rotated Sorted Array" },
          { id: 81, title: "Search in Rotated Sorted Array II" },
          { id: 153, title: "Find Minimum in Rotated Sorted Array" },
          { id: 154, title: "Find Minimum in Rotated Sorted Array II" },
          { id: 852, title: "Peak Index in a Mountain Array" },
          { id: 1095, title: "Find in Mountain Array" },
          { id: 540, title: "Single Element in a Sorted Array" },
          { id: 162, title: "Find Peak Element" },
        ],
      },
      {
        emoji: "🔁",
        name: "FIRST / LAST / LOWER–UPPER BOUND",
        problems: [
          { id: 34, title: "Find First and Last Position of Element in Sorted Array" },
          { id: 278, title: "First Bad Version" },
          { id: 69, title: "Sqrt(x)" },
          { id: 374, title: "Guess Number Higher or Lower" },
          { id: 441, title: "Arranging Coins" },
          { id: 744, title: "Find Smallest Letter Greater Than Target" },
          { id: 367, title: "Valid Perfect Square" },
        ],
      },
      {
        emoji: "🧠",
        name: "ANSWER-SPACE BINARY SEARCH (ADVANCED)",
        problems: [
          { id: 875, title: "Koko Eating Bananas" },
          { id: 1011, title: "Capacity To Ship Packages Within D Days" },
          { id: 410, title: "Split Array Largest Sum" },
          { id: 1283, title: "Find the Smallest Divisor Given a Threshold" },
          { id: 774, title: "Minimize Max Distance to Gas Station" },
          { id: 1201, title: "Ugly Number III" },
          { id: 1482, title: "Minimum Number of Days to Make m Bouquets" },
          { id: 1552, title: "Magnetic Force Between Two Balls" },
        ],
      },
      {
        emoji: "🔍",
        name: "SEARCH IN 2D / MATRIX",
        problems: [
          { id: 74, title: "Search a 2D Matrix" },
          { id: 240, title: "Search a 2D Matrix II" },
          { id: 378, title: "Kth Smallest Element in a Sorted Matrix" },
          { id: 1351, title: "Count Negative Numbers in a Sorted Matrix" },
          { id: 1901, title: "Find a Peak Element II" },
        ],
      },
      {
        emoji: "🎯",
        name: "SEARCH + TWO POINTER / LOGIC",
        problems: [
          { id: 167, title: "Two Sum II - Input Array Is Sorted" },
          { id: 633, title: "Sum of Square Numbers" },
          { id: 658, title: "Find K Closest Elements" },
          { id: 977, title: "Squares of a Sorted Array" },
          { id: 986, title: "Interval List Intersections" },
          { id: 719, title: "Find K-th Smallest Pair Distance" },
          { id: 259, title: "3Sum Smaller" },
        ],
      },
      {
        emoji: "🧱",
        name: "TERNARY / PEAK / UNIMODAL SEARCH",
        problems: [
          { id: 162, title: "Find Peak Element" },
          { id: 852, title: "Peak Index in a Mountain Array" },
          { id: 1901, title: "Find a Peak Element II" },
          { id: 1095, title: "Find in Mountain Array" },
        ],
      },
    ],
    highRoi: [
      { id: 704, title: "Binary Search" },
      { id: 35, title: "Search Insert Position" },
      { id: 34, title: "Find First and Last Position of Element in Sorted Array" },
      { id: 33, title: "Search in Rotated Sorted Array" },
      { id: 153, title: "Find Minimum in Rotated Sorted Array" },
      { id: 540, title: "Single Element in a Sorted Array" },
      { id: 875, title: "Koko Eating Bananas" },
      { id: 1011, title: "Capacity To Ship Packages Within D Days" },
      { id: 410, title: "Split Array Largest Sum" },
      { id: 74, title: "Search a 2D Matrix" },
      { id: 240, title: "Search a 2D Matrix II" },
      { id: 162, title: "Find Peak Element" },
      { id: 1095, title: "Find in Mountain Array" },
    ],
  },
];

