/* Mentor annotations keyed to the tracker’s stable problem IDs.
   The schedule snapshot is checked against the tracker by check_sprint_learning.cjs.
   Concept hints, supplemental traces and problem contracts come from SprintLessons. */
(function () {
  'use strict';

  const schedule = [
    { day: 1, phase: 1, title: "Array Fundamentals & Traversals", items: [
      { id: 'q_1_1', title: "Largest Element in an Array" },
      { id: 'q_1_2', title: "Second Largest Element in an Array without sorting" },
      { id: 'q_1_3', title: "Check if the array is sorted" },
      { id: 'q_1_4', title: "Remove duplicates from sorted array" }
    ] },
    { day: 2, phase: 1, title: "Array Rotation & Pointer Moves", items: [
      { id: 'q_2_1', title: "Left Rotate an array by one place" },
      { id: 'q_2_2', title: "Left rotate an array by D places (The 3-reverse trick!)" },
      { id: 'q_2_3', title: "Move Zeros to the end (In-place two-pointer swap)" },
      { id: 'q_2_4', title: "Linear Search" }
    ] },
    { day: 3, phase: 1, title: "Set Operations & Finding Unique", items: [
      { id: 'q_3_1', title: "Find the Union of two sorted arrays" },
      { id: 'q_3_2', title: "Intersection of two sorted arrays" },
      { id: 'q_3_3', title: "Find the number that appears once, others twice" },
      { id: 'q_3_4', title: "Find missing number in an array" }
    ] },
    { day: 4, phase: 1, title: "Subarrays & Two Sum Pattern", items: [
      { id: 'q_4_1', title: "Two Sum (Check pair exists & return indices)" },
      { id: 'q_4_2', title: "Longest Subarray with given sum K (Positives & Zeros)" },
      { id: 'q_4_3', title: "Longest Subarray with sum K (Positives + Negatives)" }
    ] },
    { day: 5, phase: 1, title: "The \"Famous Three\" Interview Algorithms", items: [
      { id: 'q_5_1', title: "Sort an array of 0s, 1s and 2s (Dutch National Flag)" },
      { id: 'q_5_2', title: "Find the Majority Element (> N/2 times - Moore's Voting)" },
      { id: 'q_5_3', title: "Kadane’s Algorithm (Maximum Subarray Sum in $O(N)$)" },
      { id: 'q_5_4', title: "Print subarray with maximum subarray sum (extend the sum-only exercise)" }
    ] },
    { day: 6, phase: 1, title: "Array Logic & State Tracking", items: [
      { id: 'q_6_1', title: "Stock Buy and Sell" },
      { id: 'q_6_2', title: "Rearrange array in alternating positive and negative items" },
      { id: 'q_6_3', title: "Leaders in an Array (Scan right to left)" },
      { id: 'q_6_4', title: "Longest Consecutive Sequence in an Array ($O(N)$ with Set)" }
    ] },
    { day: 7, phase: 1, title: "2D Matrices (Vasavi's Home Turf!)", items: [
      { id: 'q_7_1', title: "Set Matrix Zeroes" },
      { id: 'q_7_2', title: "Rotate Matrix by 90 degrees (Transpose + Reverse)" },
      { id: 'q_7_3', title: "Print matrix in spiral manner (Four boundaries)" }
    ] },
    { day: 8, phase: 2, title: "String Basics & Character Manipulation", items: [
      { id: 'q_8_1', title: "Remove Outermost Parentheses" },
      { id: 'q_8_2', title: "Reverse Words in a String" },
      { id: 'q_8_3', title: "Largest Odd Number in a String" }
    ] },
    { day: 9, phase: 2, title: "Patterns & Comparisons", items: [
      { id: 'q_9_1', title: "Longest Common Prefix" },
      { id: 'q_9_2', title: "Isomorphic Strings (Dual character mapping)" },
      { id: 'q_9_3', title: "Check if One String is a Rotation of Another ($s_1 + s_1$ trick)" }
    ] },
    { day: 10, phase: 2, title: "Frequency Counting & Anagrams", items: [
      { id: 'q_10_1', title: "Check if Two Strings are Anagram of Each Other" },
      { id: 'q_10_2', title: "Sort Characters by Frequency" },
      { id: 'q_10_3', title: "Maximum Nesting Depth of the Parentheses" }
    ] },
    { day: 11, phase: 2, title: "Conversions & Numerical Strings", items: [
      { id: 'q_11_1', title: "Roman Number to Integer" },
      { id: 'q_11_2', title: "Integer to Roman (Greedy lookup table)" },
      { id: 'q_11_3', title: "Implement Atoi (String to Integer with overflow handling)" }
    ] },
    { day: 12, phase: 2, title: "Palindromes & Substrings", items: [
      { id: 'q_12_1', title: "Check if String is Palindrome" },
      { id: 'q_12_2', title: "Longest Palindromic Substring" },
      { id: 'q_12_3', title: "Count Number of Substrings with K distinct characters" }
    ] },
    { day: 13, phase: 3, title: "Demystifying Pointers & The Linked Node", items: [
      { id: 'q_13_1', title: "Introduction to Linked List & Struct Node Creation in C++" },
      { id: 'q_13_2', title: "Traversal in a Linked List (Iterate until `temp == nullptr`)" },
      { id: 'q_13_3', title: "Find the Length of a Linked List" },
      { id: 'q_13_4', title: "Search an Element in a Linked List" }
    ] },
    { day: 14, phase: 3, title: "Insertion & Deletion Operations", items: [
      { id: 'q_14_1', title: "Insertion at Head of LL" },
      { id: 'q_14_2', title: "Insertion at Tail & K-th Position of LL" },
      { id: 'q_14_3', title: "Deletion of Head & Tail of LL" },
      { id: 'q_14_4', title: "Deletion of K-th Node & Node with Value X" }
    ] },
    { day: 15, phase: 3, title: "Doubly Linked Lists (DLL)", items: [
      { id: 'q_15_1', title: "Introduction to Doubly Linked List & Representation" },
      { id: 'q_15_2', title: "Insert and Delete in Doubly Linked List" },
      { id: 'q_15_3', title: "Reverse a Doubly Linked List (Swap `prev` and `next`)" }
    ] },
    { day: 16, phase: 3, title: "The Tortoise & Hare (Fast & Slow Pointers)", items: [
      { id: 'q_16_1', title: "Middle of a Linked List (`slow` +1, `fast` +2)" },
      { id: 'q_16_2', title: "Detect a Loop/Cycle in a Linked List" },
      { id: 'q_16_3', title: "Find the Starting Point of a Loop in LL" },
      { id: 'q_16_4', title: "Length of a Loop in Linked List" }
    ] },
    { day: 17, phase: 3, title: "Structural Reversals & Reordering", items: [
      { id: 'q_17_1', title: "Reverse a Linked List (Iterative with `prev`, `curr`, `next`)" },
      { id: 'q_17_2', title: "Check if a Linked List is a Palindrome" },
      { id: 'q_17_3', title: "Odd Even Linked List (Group odd indices, then even)" },
      { id: 'q_17_4', title: "Remove the Nth Node from End of List" }
    ] },
    { day: 18, phase: 3, title: "List Arithmetic & Merge Operations", items: [
      { id: 'q_18_1', title: "Add 1 to a number represented as a Linked List" },
      { id: 'q_18_2', title: "Add two numbers represented as Linked Lists" },
      { id: 'q_18_3', title: "Intersection point of two Y-shaped Linked Lists" }
    ] },
    { day: 19, phase: 4, title: "LIFO & FIFO Foundations", items: [
      { id: 'q_19_1', title: "Implement Stack using Arrays (`top` index pointer)" },
      { id: 'q_19_2', title: "Implement Queue using Arrays (Circular buffer with `% N`)" },
      { id: 'q_19_3', title: "Implement Stack using Queue (Rotation technique)" },
      { id: 'q_19_4', title: "Implement Queue using Stack (Amortized $O(1)$ dual stacks)" }
    ] },
    { day: 20, phase: 4, title: "Real-World Applications & Memory", items: [
      { id: 'q_20_1', title: "Implement Stack using Linked List" },
      { id: 'q_20_2', title: "Implement Queue using Linked List" },
      { id: 'q_20_3', title: "Check for Balanced Parentheses (Valid Parentheses)" },
      { id: 'q_20_4', title: "Implement Min Stack ($O(1)$ getMin operation)" }
    ] },
    { day: 21, phase: 4, title: "Monotonic Stack — The Secret Superpower", items: [
      { id: 'q_21_1', title: "Next Greater Element I (NGE - Decreasing monotonic stack)" },
      { id: 'q_21_2', title: "Next Greater Element II (Circular Array via $2N$ traversal)" },
      { id: 'q_21_3', title: "Next Smaller Element" },
      { id: 'q_21_4', title: "Number of NGEs to the right" }
    ] },
    { day: 22, phase: 4, title: "Problem Solving with Monotonic Stack", items: [
      { id: 'q_22_1', title: "Trapping Rain Water (Two pointer OR monotonic stack)" },
      { id: 'q_22_2', title: "Asteroid Collision (Positive/negative rock simulation)" },
      { id: 'q_22_3', title: "Stock Span Problem" }
    ] },
    { day: 23, phase: 4, title: "Grand Challenges of Stacks", items: [
      { id: 'q_23_1', title: "Largest Rectangle in a Histogram" },
      { id: 'q_23_2', title: "Maximal Rectangles in Binary Matrix" },
      { id: 'q_23_3', title: "Sliding Window Maximum (Monotonic deque)" }
    ] },
    { day: 24, phase: 5, title: "The Grand Review & Think-Out-Loud Session", items: [
      { id: 'q_24_1', title: "Signature Solve 1 (Array): Kadane's Algorithm from scratch" },
      { id: 'q_24_2', title: "Signature Solve 2 (String): Longest Palindromic Substring" },
      { id: 'q_24_3', title: "Signature Solve 3 (Linked List): Reverse LL & Detect Cycle" },
      { id: 'q_24_4', title: "Signature Solve 4 (Stack): Valid Parentheses & Next Greater Element" },
      { id: 'q_24_5', title: "Think-Out-Loud Simulation: Explain 1 complete problem to your brother!" }
    ] }
  ];
  const days = {};
  const toolkit = [];
  const problems = {};
  function day(number, topics, skim, tools) {
    days[number] = { topics, skim, tools };
  }
  function tool(id, title, firstDay, pain, model, api, bug, trace) {
    toolkit.push({ id, title, firstDay, pain, model, api, bug, trace });
  }
  function teach(id, brute, waste, bridge, trace, questions, clue, edges, cost, code, uses = []) {
    problems[id] = { brute, waste, bridge, trace, questions, clue, edges, cost, code, uses };
  }

  day(1, "arrays · indices · const references", "Draw a read cursor and a running answer. Separate the largest distinct pair from mere duplicate values, and a logical prefix from physical vector size.", ["vector"]);
  day(2, "rotation · in-place · modulo", "Make A|B on paper and restore each block’s order after reversing. Use a mutable reference, then test d larger than the length and a zero at each end.", ["ranges"]);
  day(3, "sorted merge · XOR · missing number", "Keep the multiset intersection contract separate from unique union. Draw the two current candidates. Demo x XOR x and the expected 0..n range.", []);
  day(4, "two sum · hash map · sliding window · prefix sums", "Cold Re-Solve Check. Ask which step felt like magic. Rebuild the two subarray approaches on blank paper, using a late negative to break the window assumption. Record the earliest equal prefix gap.", []);
  day(5, "Dutch National Flag · Moore voting · Kadane", "Draw four DNF regions and ask which edge supplies the swapped-in value. Cross out unlike votes. Draw separate boxes for Kadane’s ending-here and best-anywhere values, including an all-negative run.", ["ranges"]);
  day(6, "stock profit · stable arrangement · leaders · hash sets", "Use one minimum-so-far box, two stable write cursors, and one right-side maximum. Teach membership before expanding a consecutive run.", ["sets"]);
  day(7, "matrices · transpose · spiral", "Reuse Vasavi’s row and column diagrams. Have her mark original zeros before mutating anything. Walk a 1×4 matrix to make the spiral boundary guard visible.", ["matrix"]);
  day(8, "strings · ASCII · depth · word boundaries", "Draw each character in one cell, including spaces. Teach digit-to-number conversion and a safe backwards loop. Separate word order from letter order.", ["string"]);
  day(9, "strings · bijection · rotation · KMP", "Draw two columns for a one-to-one mapping, then put two copies of one string end to end. Teach doubled text first. Keep KMP fallback for after she explains why the doubling works.", ["bytes"]);
  day(10, "frequencies · buckets · heaps · nesting", "Compare membership with multiplicity. Try a count table and frequency buckets first, then use a max heap as a quick alternative if she can already explain the buckets.", ["bytes","heap"]);
  day(11, "Roman numerals · parse states · overflow", "Draw parse states in order. Rehearse signed limits and the pre-multiply guard. Put 900 and 400 on the greedy card row beside ordinary Roman values.", ["string"]);
  day(12, "palindromes · centers · sliding window · distinct letters", "Draw a gap center and a letter center. For exact K, count suffixes ending at a fixed right index before subtracting the two totals.", ["bytes"]);
  day(13, "singly linked list · addresses · nullptr", "Draw the pointer value as an address label and the pointee as a separate box. Preserve the head while you walk and label null explicitly.", ["pointers"]);
  day(14, "linked list · ownership · insertion · deletion", "Practice saving a link before overwriting it. Include empty and sole-node lists. Compare a returned head with passing the caller’s head pointer by reference.", ["ownership"]);
  day(15, "doubly linked list · previous · next", "Mark forward arrows solid and backward arrows dashed. Inspect both directions after each update and verify null at each boundary.", ["dll"]);
  day(16, "Floyd · midpoint · cycle entry · loop length", "Draw identities on nodes even if values repeat. Record both walkers at every tick. For cycle entry, explain the meeting distance modulo the loop length.", ["pointers"]);
  day(17, "linked list · reversal · recursion · dummy node", "Practice saving next aloud. Draw recursive frames separately from heap nodes. Rehearse palindrome restoration and test removal of the actual head.", ["recursion"]);
  day(18, "linked list · carry · digit order · intersection", "Label the units end before adding. Use one dummy for output building, and draw a shared node only once when practicing the Y-shaped exercise.", ["ownership","recursion"]);
  day(19, "stack · queue · array · circular buffer · amortized", "Teach LIFO vs FIFO with the same push sequence. Rehearse wraparound and full vs empty. Have her mark when each value moves between the two stacks.", ["stack","queue"]);
  day(20, "linked stack · linked queue · brackets · min stack", "Use the same linked boxes for both wrappers. Show why the queue’s final pop clears both pointers. Trace two equal minima and two bracket types.", ["stack","queue","ownership"]);
  day(21, "monotonic stack · greater · smaller · Fenwick tree", "For nearest matches, say which candidates lose and why equal values are popped. Count-greater queries need every qualifying value. Start with the tracker’s suffix scan, then offer a Fenwick extension.", ["mono","fenwick"]);
  day(22, "trapping rain · collision · stock span", "Choose which water boundary is already certified. For collisions, compare direction before magnitude. For span, keep the nearest strictly greater day.", ["mono"]);
  day(23, "histogram · maximal rectangle · sliding max · deque", "Derive width from exclusive boundaries. Reset heights on zeros. For the deque, separate expired indices at the front from dominated ones at the back.", ["mono","deque"]);
  day(24, "review · cold solve · teach-back", "Use fresh paper and give one prompt at a time. Let Vasavi choose a clean example, explain why it works, and test one boundary. Move lingering gaps to the cold queue.", []);

  tool("vector", "Vector and index bounds", 1,
    "Find the maximum of [4,1,9,2].\nThen update the caller’s first cell without copying the row.",
    "One indexed row owns its elements. An alias lets both functions see the same cells.",
    ["a[i] read or write O(1) within bounds","a.size() O(1)","a.empty() O(1)","a.front() / a.back() O(1) when nonempty","a.push_back(x) amortized O(1)"],
    "a.size() is unsigned. Use a one-past-end backward cursor or std::ssize(a) before subtracting.",
    "[4,1,9,2] → best 4,4,9,9\nAlias a[0], write 6 → [6,1,9,2]");

  tool("ranges", "In-place swaps and half-open ranges", 2,
    "Rotate [1,2,3,4] two places.\nTry moving one cell at a time without losing anything.",
    "An iterator pair [first,last) brackets a block. The end is a boundary one past the last value.",
    ["a.begin() and a.end() O(1)","a.begin()+i O(1) for a vector","swap(a[i],a[j]) O(1) for ints","reverse(first,last) O(block length)"],
    "Passing the final element as last leaves that element out. Never dereference end().",
    "[1,2 | 3,4] → [2,1 | 4,3] → [3,4 | 1,2]");

  tool("sets", "Ordered set and hash set", 6,
    "Find the consecutive run in [5,2,4,3,3].\nTest membership without scanning the whole row each time.",
    "One card per distinct key. A set maintains sorted order. An unordered_set trades order for expected constant lookup.",
    ["insert(x)","count(x) or contains(x)","erase(x)","empty() or size() O(1)","set::lower_bound(x) O(log u)"],
    "Only set has ordered lower_bound. For inserts, membership, and erases: set O(log u), unordered_set expected O(1), worst O(u). Guard x±1 at integer limits.",
    "Insert 5,2,4,3,3 → {2,3,4,5}\n2 lacks 1 → 2,3,4,5, then miss 6");

  tool("matrix", "Nested vectors and matrix coordinates", 7,
    "Clear the column containing 0 in [1 0; 3 4].\nTry changing a row through a range-for copy.",
    "The outer vector holds rows. A row reference points to the original row and retains its column positions.",
    ["a.size() rows O(1)","a[0].size() columns O(1) after empty check","a[r][c] O(1)","for (auto& row : a) visits rows in O(rows)","swap(a[r][c],a[c][r]) O(1) per valid pair"],
    "Rows and columns can differ. An empty outer vector makes a[0] invalid.",
    "[1 0; 3 4] → write (1,1)=0 → [1 0; 3 0]");

  tool("string", "String and ASCII digit arithmetic", 8,
    "Find the longest odd prefix of ['3','5','4','2','0'].\nConverting the whole row would overflow for long inputs.",
    "A string is a mutable row of characters. Digits are contiguous, so '5' − '0' gives the integer 5.",
    ["s[i] O(1) within bounds","s.size() / s.empty() O(1)","s.push_back(ch) amortized O(1)","s.substr(pos,len) O(len copied)","digit = ch - '0' O(1) after checking '0'..'9'"],
    "Avoid s.size()-1 on an empty string. For ctype functions cast a signed char to unsigned char first.",
    "\"35420\" scan ← 0 even, 2 even, 4 even, 5 odd\nCopy \"35\"");

  tool("bytes", "Fixed byte tables", 9,
    "Decide whether [p,a,p,e,r] can map to [t,i,t,l,e].\nRe-reading old pairs for every letter gets expensive.",
    "Each byte has a permanent slot. Two tables let you look up who maps to whom in both directions.",
    ["array<int,256> table fixed storage","table.fill(-1) O(A)","table[key] O(1)","static_cast<unsigned char>(ch) O(1)"],
    "Plain char can be negative. Cast before using it as an index. For a 26-cell table, check that all inputs are lowercase letters.",
    "p↔t, a↔i, p↔t again, e↔l, r↔e → consistent");

  tool("heap", "Priority queue", 10,
    "From ['t','r','e','e'], output the most frequent symbol first.\nThen get the next winner without rescanning all counts.",
    "A heap remembers the best item at its root. To teach pair ordering, store {frequency, character}.",
    ["priority_queue<int> maxHeap or priority_queue<int, vector<int>, greater<int>> minHeap","push(x) O(log u)","top() O(1)","pop() O(log u)","empty() O(1)"],
    "top() and pop() require a nonempty heap. pop() returns void, so copy top() first.",
    "\"tree\" → push {1,r},{1,t},{2,e}\nmax pops e,e output first, then t then r by pair tie order");

  tool("pointers", "Pointers and singly linked nodes", 13,
    "Walk [4,1,9,2] after the values have moved to separate boxes.\nThe next box can be anywhere in memory.",
    "A pointer contains a box’s address. Draw the address label outside the node and keep data and next inside it.",
    ["Node* p = head O(1)","p != nullptr O(1)","p->data O(1) if p is valid","p = p->next O(1) if p is valid","p->next = nextNode O(1)"],
    "Never dereference nullptr. Comparing p and q checks node identity, even when their data are equal.",
    "A:4 → B:1 → C:9 → D:2 → null\np: A → B → C → D → null");

  tool("ownership", "Allocate, rewire and delete", 14,
    "Delete the second box in [4,1,9,2].\nKeep the last two nodes reachable after the deletion.",
    "The head is an entry arrow. New nodes enter the chain through a link. Unlink a node before releasing it.",
    ["new Node{value,next} allocates one node","Node*& head aliases the caller’s pointer O(1)","Node* next = target->next O(1)","previous->next = next O(1)","delete target releases one node"],
    "Reading target->next after delete is use-after-free. Only delete a node you own. Local dummy nodes are never passed to delete.",
    "4 → 1 → 9 → 2\nsave 9, set 4.next=9, delete 1 → 4 → 9 → 2");

  tool("dll", "Doubly linked nodes", 15,
    "Given a pointer to 9 in [4,1,9,2], remove it.\nKeep forward and backward walks correct.",
    "A node remembers its neighbors in both directions. Each link has a partner that must be updated.",
    ["p->prev O(1)","p->next O(1)","left->next = right O(1) if left exists","right->prev = left O(1) if right exists","update head when left is null O(1)"],
    "A one-way repair may print correctly forward and break when walking backward. Check for null at both ends.",
    "4 ↔ 1 ↔ 9 ↔ 2\n1.next=2, 2.prev=1, delete 9 → 4 ↔ 1 ↔ 2");

  tool("recursion", "Recursion frames", 17,
    "Reverse the four-node chain [4,1,9,2] recursively.\nShow what every waiting call must remember.",
    "Draw a box per call with its own local arguments and return place. Indent child calls and draw upward return arrows. For branching calls put each child on its own branch.",
    ["call f(smallerInput) adds one frame","store local head or index O(1) per frame","base case returns directly O(1)","return a result to the caller O(1) for a pointer","one call per node gives O(n) time and O(n) call-stack space"],
    "A missing base case or very long chain can exhaust the stack. Keep the original next link until the child returns.",
    "rev(4) → rev(1) → rev(9) → rev(2), base\nreturn unwinds 2→9, then 2→9→1, then 2→9→1→4");

  tool("stack", "Stack", 19,
    "Read [4,1,9,2] and undo the two latest actions.\nFinding the latest live item by rescanning costs extra work.",
    "Only the newest live entry is visible at the top. Older entries wait underneath it.",
    ["stack<int> s","push(x) O(1)","top() O(1)","pop() O(1)","empty() O(1)"],
    "top() and pop() need a nonempty stack. Read the value before calling pop().",
    "push 4,1,9,2 → [4,1,9,2] (top right)\npop 2, pop 9 → top 1");

  tool("queue", "Queue", 19,
    "Serve the arrivals [4,1,9,2] in their original order.\nShifting everybody left on each service is wasteful.",
    "Add at the tail and read from the head. A ring buffer or a deque-backed queue avoids shifting.",
    ["queue<int> q","push(x) O(1)","front() O(1)","pop() O(1)","empty() / size() O(1)"],
    "front() and pop() need a nonempty queue. A circular array must distinguish full from empty.",
    "push 4,1,9; pop 4; push 2\nqueue front→back: 1,9,2");

  tool("mono", "Monotonic stack", 21,
    "Find the next greater value for each of [2,1,5,3,4].\nScanning all suffixes repeats many comparisons.",
    "Keep useful candidates in value order. If a closer candidate is at least as good, a farther candidate can lose its place permanently.",
    ["push(value or index) O(1)","top() O(1)","pop() O(1)","empty() O(1)","each item is pushed and popped at most once, O(n) total"],
    "For a strictly greater answer, pop equals as well as smaller values. Test emptiness after each pop before reading top.",
    "from right: 4→none, 3→4, 5 pops 3 and 4→none\n1→5, 2 pops 1→5\nout [5,5,-1,4,-1]");

  tool("fenwick", "Fenwick tree for suffix counts", 21,
    "Count how many values after index 0 of [3,4,2,7,5] exceed 3.\nWith many query indices, rescanning suffixes repeats the counts.",
    "Sort and rank the values. Lay rank buckets on paper. Each tree cell owns a power-of-two block of consecutive buckets.",
    ["sort and unique rank values O(n log n)","lower_bound gives a rank in O(log n)","add(rank,1) walks rank += rank & -rank in O(log n)","prefix(rank) walks rank -= rank & -rank in O(log n)","seen - prefix(rank) counts strictly larger values in O(log n)"],
    "Ranks start at 1. Updating rank 0 would never advance. Include equal values in prefix(rank) so they are excluded from the answer.",
    "scan suffix right→left: seen {5,7,2,4}\ncounts at ranks ≤ rank(3): one value (2)\n4 − 1 = 3 greater");

  tool("deque", "Deque for a sliding maximum", 23,
    "Slide a width-3 window over [4,1,3,2,5].\nThe old maximum leaves while a newer candidate might already be better.",
    "Both ends work in O(1). Keep live indices at the front and discard dominated candidates at the back.",
    ["push_back(i) O(1)","pop_back() O(1)","front() / back() O(1)","pop_front() O(1)","empty() O(1)"],
    "Check emptiness before either end is read. Storing indices lets you tell exactly when a particular occurrence expires.",
    "[4,1,3] → keep indices [0,2], max 4\n[1,3,2] → [2,3], max 3\n[3,2,5] → [4], max 5");

  teach("q_1_1",
    "Sort a copy and return its last value.",
    "The rest of the ordering never enters the answer.",
    "Cover the scanned prefix and ask what one number should remain visible.",
    `[-8,-3,-10,-4]
best: -8 → -3 → -3 → -3`,
    ["What goes wrong if best starts at 0?"],
    "Compare the next cell against one running value.",
    ["[-8] → -8","[-6,-6,-7] → -6"],
    "O(n) time, O(1) extra space. Nonempty input.",
    `int largest(const vector<int>& a) {
    int best = a.front();
    for (int x : a) best = max(best, x);
    return best;
}`);

  teach("q_1_2",
    "Sort, then scan backward past copies of the maximum.",
    "The values below second place need no ordering.",
    "Keep two boxes and ask where the old winner goes after a larger value arrives.",
    `[4,7,7,2,6]
(max, second): (4,∅) → (7,4) → (7,4) → (7,4) → (7,6)`,
    ["Does a repeated maximum change either box?"],
    "A new maximum promotes the old maximum to runner-up.",
    ["[5,5] → absent","[INT_MIN,-7] → INT_MIN"],
    "O(n) time, O(1) extra space. Translate nullopt to the judge sentinel if needed.",
    `optional<int> secondLargest(const vector<int>& a) {
    optional<int> first, second;
    for (int x : a) {
        if (!first || x > *first) {
            second = first;
            first = x;
        } else if (x < *first && (!second || x > *second)) {
            second = x;
        }
    }
    return second;
}`);

  teach("q_1_3",
    "Compare every earlier value with every later value.",
    "A distant inversion already implies an adjacent drop.",
    "Find the earliest local witness that invalidates the claim.",
    `[1,1,3,2,4]
1≤1 ✓   1≤3 ✓   3>2 ✗ → stop`,
    ["Why is a tie allowed? Why do passing adjacent checks imply all distant checks pass?"],
    "Try proving the statement by extending a sorted prefix one cell.",
    ["[] → true","[2,2,2] → true","[1,2,0] → false"],
    "O(n) worst-case time, O(1) extra space.",
    `bool sorted(const vector<int>& a) {
    for (size_t i = 1; i < a.size(); ++i)
        if (a[i] < a[i - 1]) return false;
    return true;
}`);

  teach("q_1_4",
    "Erase each duplicate immediately.",
    "Each erase may shift the suffix again.",
    "Draw a read arrow and a write hole, then ask which prefix the checker will read.",
    `[1,1,2,2,3]
read: 1 1 2 2 3
keep: 1 · 2 · 3
prefix [1,2,3], k=3`,
    ["Can the write index overtake the read index?"],
    "Compare only with the last value kept.",
    ["[] → 0","[2,2,2] → 1","[1,2,3] → 3"],
    "O(n) time, O(1) extra space.",
    `size_t uniquePrefix(vector<int>& a) {
    size_t write = 0;
    for (int x : a)
        if (write == 0 || x != a[write - 1]) a[write++] = x;
    return write;
}`);

  teach("q_2_1",
    "Build a second vector with shifted positions.",
    "The destination slot is already reusable as you scan left to right.",
    "Ask which value disappears under the first assignment.",
    `[4,8,1,6]: save 4
[8,8,1,6] → [8,1,1,6] → [8,1,6,6]
restore 4 → [8,1,6,4]`,
    ["What is lost if you fill the left shift starting from the right end?"],
    "Fill the hole by copying from its right neighbor.",
    ["[] → []","[5] → [5]","[1,2] → [2,1]"],
    "O(n) time, O(1) extra space.",
    `void rotateOne(vector<int>& a) {
    if (a.empty()) return;
    int first = a.front();
    for (size_t i = 1; i < a.size(); ++i) a[i - 1] = a[i];
    a.back() = first;
}`);

  teach("q_2_2",
    "Repeat a single left shift d times.",
    "Most items move d times even though only two blocks swap places.",
    "Draw A|B and ask how to swap the blocks while restoring internal order.",
    `[1,2 | 3,4,5], d=2
reverse A → [2,1 | 3,4,5]
reverse B → [2,1 | 5,4,3]
reverse all → [3,4,5 | 1,2]`,
    ["What reverses a block’s local reversal? Why reduce d first?"],
    "Reverse the whole row on paper and inspect each block’s internal order.",
    ["[1,2,3], d=7 → [2,3,1]","[1,2], d=2 → unchanged","[], d=5 → []"],
    "O(n) time, O(1) extra space. d is nonnegative.",
    `void rotateLeft(vector<int>& a, size_t d) {
    if (a.empty()) return;
    auto split = a.begin() + d % a.size();
    reverse(a.begin(), split);
    reverse(split, a.end());
    reverse(a.begin(), a.end());
}`);

  teach("q_2_3",
    "Shift the suffix left every time you find a zero.",
    "Each zero can make later nonzeros move again.",
    "Mark the first unfinished output slot and scan left to right.",
    `[0,1,0,3,2]
read 1 → [1,0,0,3,2]
read 3 → [1,3,0,0,2]
read 2 → [1,3,2,0,0]`,
    ["What breaks if you fill zero slots using the last value?"],
    "Read nonzeros in order and place each at the next front slot.",
    ["[0,0] → unchanged","[3,1,2] → unchanged","[1,0,2,0,1] → [1,2,1,0,0]"],
    "O(n) time, O(1) extra space.",
    `void moveZeroes(vector<int>& a) {
    size_t write = 0;
    for (size_t read = 0; read < a.size(); ++read)
        if (a[read] != 0) swap(a[write++], a[read]);
}`);

  teach("q_2_4",
    "Collect every matching index and then return the first.",
    "Everything after the first hit is irrelevant.",
    "Ask her to certify that all earlier positions failed before she stops.",
    `[7,2,9,2], target=2
0: 7≠2
1: 2=2 → return 1`,
    ["When might you have to inspect every cell?"],
    "Walk in the same order as the desired first index.",
    ["[], x=1 → -1","[4,1,4], x=4 → 0","[1,2,3], x=3 → 2"],
    "O(n) worst-case time, O(1) extra space. First zero-based index.",
    `int linearSearch(const vector<int>& a, int target) {
    for (int i = 0; i < ssize(a); ++i)
        if (a[i] == target) return i;
    return -1;
}`);

  teach("q_3_1",
    "Concatenate, sort, and remove duplicates.",
    "The two input tails are already sorted.",
    "Reveal just the current element of each input and ask which can safely go next.",
    `A=[1,1,3]  B=[1,2,3]
read: 1A,1A,1B,2B,3A,3B
emit: 1, ·, ·, 2, 3, ·`,
    ["Why can you compare each chosen item with just the last output?"],
    "Consume the smaller available item and suppress adjacent duplicate output.",
    ["[], [2,2] → [2]","[1,1], [1,1] → [1]","[4], [1,2] → [1,2,4]"],
    "O(n+m) time, O(1) auxiliary space, O(n+m) output.",
    `vector<int> sortedUnion(const vector<int>& a, const vector<int>& b) {
    vector<int> out;
    size_t i = 0, j = 0;
    while (i < a.size() || j < b.size()) {
        int x;
        if (j == b.size() || (i < a.size() && a[i] <= b[j])) x = a[i++];
        else x = b[j++];
        if (out.empty() || out.back() != x) out.push_back(x);
    }
    return out;
}`);

  teach("q_3_2",
    "For each item in A, scan B for an unused match.",
    "The same too-small candidates are examined repeatedly.",
    "Ask which value can never match an unseen value in the other list.",
    `A=[1,2,2]  B=[2,2,3]
1<2 → skip A[0]
2=2 → emit 2, step both
2=2 → emit 2, step both`,
    ["Why advance both on equality? What changes if the output must be distinct?"],
    "When the left value is smaller, the entire right tail is too large.",
    ["[1,1,1], [1] → [1]","[1,2], [4,5] → []","[], [2] → []"],
    "O(n+m) time, O(1) auxiliary space, O(min(n,m)) output.",
    `vector<int> sortedIntersection(const vector<int>& a, const vector<int>& b) {
    vector<int> out;
    size_t i = 0, j = 0;
    while (i < a.size() && j < b.size()) {
        if (a[i] < b[j]) ++i;
        else if (b[j] < a[i]) ++j;
        else {
            out.push_back(a[i++]);
            ++j;
        }
    }
    return out;
}`);

  teach("q_3_3",
    "Count every value in a table.",
    "Full counts carry extra state when every repeated value occurs twice.",
    "Draw identical bit rows and ask what XOR writes underneath them.",
    `[4,1,4,2,2]
accumulator: 0 → 4 → 5 → 1 → 3 → 1
(4^4) ^ (2^2) ^ 1 = 1`,
    ["Why do matching values cancel even when far apart?"],
    "XOR is commutative and x ^ x is zero.",
    ["[0] → 0","[2,0,2] → 0","[-3,5,5] → -3"],
    "O(n) time, O(1) extra space.",
    `int singleNumber(const vector<int>& a) {
    int remaining = 0;
    for (int x : a) remaining ^= x;
    return remaining;
}`);

  teach("q_3_4",
    "Search the input for every expected value.",
    "Every candidate walks the same input again.",
    "Write 0 through n above the array and ask what survives matching each present value.",
    `n=5, a=[0,1,2,4,5]
expected sum=15, actual sum=12
remaining=3`,
    ["Which range is promised? Where could int overflow before division?"],
    "Subtract each present value from the theoretical total.",
    ["[1] → 0","[0,1,2] → 3","[] → 0"],
    "O(n) time, O(1) extra space. Distinct input in 0..n.",
    `int missingNumber(const vector<int>& a) {
    long long n = ssize(a);
    long long remaining = n * (n + 1) / 2;
    for (int x : a) remaining -= x;
    return static_cast<int>(remaining);
}`);

  teach("q_4_1",
    "Try every pair of distinct indices.",
    "Each new value searches the familiar earlier prefix for a single complement.",
    "Write the complement first. Ask what a Yes/No answer can discard that index output requires.",
    `[3,1,4,3], target=6
index 0 wants 3, miss → store 3:0
index 1 wants 5, miss → store 1:1
index 2 wants 2, miss → store 4:2
index 3 wants 3, hit → [0,3]`,
    ["Why look up before inserting?","What travels with a sorted value if the output needs original indices?"],
    "Store only earlier positions and look up target − current.",
    ["[3], k=6 → absent","[3,3], k=6 → [0,1]","[-4,2,5], k=1 → [0,2]"],
    "Expected O(n) time, worst O(n²), O(n) auxiliary space. For Yes/No alone, sorting plus two pointers takes O(n log n) time.",
    `optional<pair<int, int>> twoSum(const vector<int>& a, long long target) {
    unordered_map<long long, int> seen;
    for (int i = 0; i < ssize(a); ++i) {
        auto it = seen.find(target - a[i]);
        if (it != seen.end()) return pair{it->second, i};
        seen.emplace(a[i], i);
    }
    return nullopt;
}`);

  teach("q_4_2",
    "Extend a running sum from every start.",
    "Many trials revisit the same already-too-large left edge.",
    "Add one right cell and ask if a nonnegative extension can rescue an oversized window.",
    `[1,0,2,0,3], K=3
r=0,1: sums 1,1
r=2: [1,0,2], best 3
r=3: [1,0,2,0], best 4
r=4: sum 6, drop 1,0,2 → [0,3], best 4`,
    ["Why keep a leading zero when the sum equals K?","What does [4,-1] do to the shrink rule?"],
    "Nonnegative values let us discard left edges permanently on sum > K.",
    ["[0,0,1,0], K=0 → 2","[4,0,1], K=5 → 3","[4], K=3 → 0"],
    "O(n) time, O(1) extra space. Values and K are nonnegative.",
    `int longestNonnegative(const vector<int>& a, long long k) {
    int left = 0, best = 0;
    long long sum = 0;
    for (int right = 0; right < ssize(a); ++right) {
        sum += a[right];
        while (left <= right && sum > k) sum -= a[left++];
        if (sum == k) best = max(best, right - left + 1);
    }
    return best;
}`);

  teach("q_4_3",
    "Try all starts and ends with running sums.",
    "Neighboring ranges redo prefix arithmetic.",
    "Label the gaps, and ask which earlier label makes the difference K.",
    `[1,-1,5,-2,3], K=3
gaps:   0 1 2 3 4 5
prefix: 0 1 0 5 3 6
end gap 4: seek 3−3=0; earliest gap 0 → length 4
end gap 5: seek 6−3=3; gap 4 → length 1`,
    ["Why keep gap 0 instead of replacing it with gap 2?","What case needs the initial zero prefix?"],
    "The sum between two gap labels is their difference.",
    ["[4,-1], K=3 → 2","[0,0,0], K=0 → 3","[-2,-3,5], K=-5 → 2"],
    "Expected O(n) time, worst O(n²), O(n) auxiliary space.",
    `int longestWithNegatives(const vector<int>& a, long long k) {
    unordered_map<long long, int> first{{0, 0}};
    long long prefix = 0;
    int best = 0;
    for (int i = 0; i < ssize(a); ++i) {
        prefix += a[i];
        auto it = first.find(prefix - k);
        if (it != first.end()) best = max(best, i + 1 - it->second);
        first.emplace(prefix, i + 1);
    }
    return best;
}`);

  teach("q_5_1",
    "Sort with comparisons or count colors and rewrite.",
    "Sorting orders equal colors unnecessarily. Counting is linear with a second pass.",
    "Draw four regions and ask where each swap gets its incoming value.",
    `[2,0,1,2,0]  (low,mid,high)=(0,0,4)
2: swap with 4 → [0,0,1,2,2]; (0,0,3)
0: place at low → (1,1,3)
0: place at low → (2,2,3)
1: advance → (2,3,3)
2: shrink → (2,3,2), done`,
    ["Why does mid advance after swapping a 0 but stay after swapping a 2?","What happens when mid == high?"],
    "Mark all of [mid,high] unknown before trying a swap.",
    ["[2,0] → [0,2]","[1,1,1] → unchanged","[2,2,0,0] → [0,0,2,2]"],
    "O(n) time, O(1) extra space. Every step classifies one unknown.",
    `void sortColors(vector<int>& a) {
    int low = 0, mid = 0, high = static_cast<int>(ssize(a)) - 1;
    while (mid <= high) {
        if (a[mid] == 0) {
            swap(a[low], a[mid]);
            ++low;
            ++mid;
        } else if (a[mid] == 1) {
            ++mid;
        } else {
            swap(a[mid], a[high]);
            --high;
        }
    }
}`);

  teach("q_5_2",
    "Count every value and look for a count over n/2.",
    "The table keeps counts of values that can be canceled in pairs.",
    "Cross out unlike pairs and ask whether a true majority can disappear.",
    `[2,2,1,1,2]
(candidate,balance): (2,1) → (2,2) → (2,1) → (2,0) → (2,1)
Verify 2 occurs 3 times, and 3 > floor(5/2).`,
    ["What does the last candidate mean without a majority guarantee?","Can removing a pair of different values eliminate a strict majority?"],
    "Begin a fresh group on the next value when the balance hits zero.",
    ["[1,2,3,4] → absent","[2,2,1,1] → absent","[-3] → -3"],
    "O(n) time including verification, O(1) extra space.",
    `optional<int> majority(const vector<int>& a) {
    int candidate = 0, balance = 0;
    for (int x : a) {
        if (balance == 0) candidate = x;
        balance += candidate == x ? 1 : -1;
    }
    if (count(a.begin(), a.end(), candidate) > ssize(a) / 2) return candidate;
    return nullopt;
}`);

  teach("q_5_3",
    "Grow a running sum for every possible start.",
    "Only the best prior ending can improve most when extended by the same new value.",
    "Draw separate boxes for best ending here and best anywhere.",
    `[-2,3,-1,4,-5]
ending: -2 → 3 → 2 → 6 → 1
best:   -2 → 3 → 3 → 6 → 6
At 3 restart because the previous ending is negative.`,
    ["Why does [-5,-2,-8] break a draft with best initialized to 0?","How can a negative element belong to the winning interval?"],
    "At each position, compare starting here with extending the previous best ending.",
    ["[-5,-2,-8] → -2","[0,-1,0] → 0","[5,-1,5,-20] → 9"],
    "O(n) time, O(1) extra space. Nonempty input.",
    `long long maximumSum(const vector<int>& a) {
    long long ending = a.front(), best = ending;
    for (size_t i = 1; i < a.size(); ++i) {
        ending = max(static_cast<long long>(a[i]), ending + a[i]);
        best = max(best, ending);
    }
    return best;
}`);

  teach("q_5_4",
    "Find the maximum, then enumerate ranges again to recover endpoints.",
    "The winning range was known as soon as the best sum improved.",
    "Use one underline for the current attempt and one for the saved winner.",
    `[-2,3,-1,4,-5]
restart at 1, save [1,1] sum 3
extend to 2, sum 2
extend to 3, save [1,3] sum 6
extend to 4, sum 1, save stays [1,3] → [3,-1,4]`,
    ["Why keep the candidate start separate from the saved start? Which result survives a tie?"],
    "A reset changes the candidate start. A new best snapshots both endpoints.",
    ["[-7,-2,-9] → [-2]","[2,-10,2] → first [2]","[2,-1,3,-9,1] → [2,-1,3]"],
    "O(n) time, O(1) auxiliary space, O(k) returned output. Nonempty input.",
    `vector<int> maximumSegment(const vector<int>& a) {
    long long ending = a.front(), best = ending;
    size_t start = 0, bestLeft = 0, bestRight = 0;
    for (size_t i = 1; i < a.size(); ++i) {
        if (ending < 0) {
            ending = a[i];
            start = i;
        } else ending += a[i];
        if (ending > best) {
            best = ending;
            bestLeft = start;
            bestRight = i;
        }
    }
    return {a.begin() + bestLeft, a.begin() + bestRight + 1};
}`);
  teach("q_6_1",
    "Try each buy with all later sells.",
    "For one sell, any higher earlier buy is worse.",
    "Cover future prices and ask for one earlier number.",
    `[7,1,5,3,6,4]
min:  7 1 1 1 1 1
best: 0 0 4 4 5 5`,
    ["Why can the minimum fall after you already found a good profit?"],
    "For today’s sale, only the cheapest available buy can win.",
    ["[5,4,2] → 0","[4] → 0","[5,8,1,2] → 3"],
    "O(n) time, O(1) extra space.",
    `long long stockProfit(const vector<int>& prices) {
    if (prices.empty()) return 0;
    long long cheapest = prices.front(), best = 0;
    for (long long price : prices) {
        best = max(best, price - cheapest);
        cheapest = min(cheapest, price);
    }
    return best;
}`);

  teach("q_6_2",
    "For each wrong sign, find and shift in the next matching element.",
    "Searching and shifting revisits much of the same suffix.",
    "Draw alternating destination seats.",
    `[3,1,-2,-5,2,-4]
positive seats 0:3, 2:1, 4:2
negative seats 1:-2, 3:-5, 5:-4
answer [3,-2,1,-5,2,-4]`,
    ["Why could a direct swap with the next opposite sign break stability?"],
    "Use one write cursor per sign, advancing it by two.",
    ["[-1,1] → [1,-1]","[-3,-2,6,1] → [6,-3,1,-2]"],
    "O(n) time, O(1) auxiliary space, O(n) output. Equal numbers of positives and negatives.",
    `vector<int> alternateSigns(const vector<int>& a) {
    vector<int> out(a.size());
    size_t positive = 0, negative = 1;
    for (int x : a) {
        size_t& next = x > 0 ? positive : negative;
        out[next] = x;
        next += 2;
    }
    return out;
}`);

  teach("q_6_3",
    "At each index, scan the entire suffix.",
    "Most adjacent starting points reread almost the same suffix.",
    "Start on the right and ask what value can speak for its whole suffix.",
    `[10,22,12,3,0,6]
from right: 6✓, 0✗, 3✗, 12✓, 22✓, 10✗
collected [6,12,22] → reverse`,
    ["Does a leader allow an equal value to its right under this exercise’s rule?"],
    "Keep the maximum of the part already inspected.",
    ["[4,4,4] → [4]","[-2,-4,-6] → all three","[] → []"],
    "O(n) time, O(1) auxiliary space, O(n) output. Strict leader variant.",
    `vector<int> leaders(const vector<int>& a) {
    vector<int> out;
    for (int i = static_cast<int>(ssize(a)) - 1; i >= 0; --i)
        if (out.empty() || a[i] > out.back()) out.push_back(a[i]);
    reverse(out.begin(), out.end());
    return out;
}`);

  teach("q_6_4",
    "Start a consecutive walk at every value and scan the array for each successor.",
    "Runs are repeatedly explored from their middles and duplicates.",
    "Ask which candidate lacks a predecessor.",
    `[8,4,2,5,3,3] → set {2,3,4,5,8}
2 lacks 1 → walk 2,3,4,5 → 4
8 lacks 7 → length 1
3,4,5 skip`,
    ["Why iterate the set instead of the original array?"],
    "Give each run a unique starting point: the value with missing predecessor.",
    ["[2,2,3,4,2] → 3","[INT_MIN,INT_MAX] → 1","[] → 0"],
    "Expected O(n) time, worst O(n²), O(n) auxiliary space.",
    `int longestConsecutive(const vector<int>& a) {
    unordered_set<long long> values(a.begin(), a.end());
    int best = 0;
    for (long long start : values) {
        if (values.count(start - 1)) continue;
        long long next = start + 1;
        while (values.count(next)) ++next;
        best = max(best, static_cast<int>(next - start));
    }
    return best;
}`);

  teach("q_7_1",
    "Zero a row and column the moment you meet a zero.",
    "New zeros turn into false evidence, and overlapping original zeros can rewrite lines.",
    "Draw separate flags first, then move the flags onto the boundary.",
    `[1 2 0; 4 5 6]
row0 had 0, col0 did not, col2 marked
clear interior (1,2), then row0
result [0 0 0; 4 5 0]`,
    ["Why save the first row and first column flags separately?"],
    "Mark every original zero before acting on the marks.",
    ["[[0,2,3],[4,5,6]] → [[0,0,0],[0,5,6]]","[[1],[0],[3]] → all zero","no zeros → unchanged"],
    "O(rows×cols) time, O(1) extra space. The tracker first teaches separate O(rows+cols) flags.",
    `void setZeroes(vector<vector<int>>& a) {
    if (a.empty() || a.front().empty()) return;
    size_t rows = a.size(), cols = a.front().size();
    bool firstRow = find(a[0].begin(), a[0].end(), 0) != a[0].end();
    bool firstCol = false;
    for (const auto& row : a) firstCol = firstCol || row[0] == 0;
    for (size_t r = 1; r < rows; ++r)
        for (size_t c = 1; c < cols; ++c)
            if (a[r][c] == 0) a[r][0] = a[0][c] = 0;
    for (size_t r = 1; r < rows; ++r)
        for (size_t c = 1; c < cols; ++c)
            if (a[r][0] == 0 || a[0][c] == 0) a[r][c] = 0;
    if (firstRow) fill(a[0].begin(), a[0].end(), 0);
    if (firstCol) for (auto& row : a) row[0] = 0;
}`);

  teach("q_7_2",
    "Write each location into a rotated second grid.",
    "The extra grid is avoidable even though every value does need a destination.",
    "Track one coordinate through a diagonal mirror and a left-right mirror.",
    `[1 2; 3 4] → transpose [1 3; 2 4]
reverse rows → [3 1; 4 2]
3 moves (1,0) → (0,1) → (0,0)`,
    ["What happens if you swap on both sides of the diagonal?"],
    "Transpose swaps coordinates, then reverse only the column coordinate.",
    ["[[9]] → unchanged","[[1,2],[3,4]] → [[3,1],[4,2]]","2×3 input needs a 3×2 output"],
    "O(n²) time, O(1) extra space for an n×n matrix.",
    `void rotateClockwise(vector<vector<int>>& a) {
    for (size_t r = 0; r < a.size(); ++r)
        for (size_t c = r + 1; c < a.size(); ++c) swap(a[r][c], a[c][r]);
    for (auto& row : a) reverse(row.begin(), row.end());
}`);

  teach("q_7_3",
    "Walk by facing direction and mark every visited cell.",
    "A full grid records an area whose remaining boundary needs four indices.",
    "Cross out each completed side before drawing the next one.",
    `[1 2 3; 4 5 6]
top → 1,2,3; right → 6; bottom → 5,4
left skipped: no rows remain`,
    ["Which guard prevents a single row or column from being printed twice?"],
    "After traversing a side, move that boundary inward immediately.",
    ["[[1,2,3]] → [1,2,3]","[[1],[2],[3]] → [1,2,3]","[] → []"],
    "O(rows×cols) time, O(1) auxiliary space, O(rows×cols) output.",
    `vector<int> spiral(const vector<vector<int>>& a) {
    if (a.empty() || a[0].empty()) return {};
    int top = 0, bottom = static_cast<int>(ssize(a)) - 1;
    int left = 0, right = static_cast<int>(ssize(a[0])) - 1;
    vector<int> out;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; ++c) out.push_back(a[top][c]);
        ++top;
        for (int r = top; r <= bottom; ++r) out.push_back(a[r][right]);
        --right;
        if (top <= bottom) {
            for (int c = right; c >= left; --c) out.push_back(a[bottom][c]);
            --bottom;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; --r) out.push_back(a[r][left]);
            ++left;
        }
    }
    return out;
}`);

  teach("q_8_1",
    "Store every primitive, trim it, then join.",
    "Copying entire primitives just to discard two characters per primitive adds work and storage.",
    "Ask for depth on each side of a bracket.",
    `input ( ( ) ) ( )
depth 1 2 1 0 1 0
keep  · ( ) · · · → ()`,
    ["Why check depth before incrementing for an opening but after decrementing for a closing?"],
    "A return to depth zero finishes one primitive.",
    ["\"()()\" → \"\"","\"((()))\" → \"(())\"","\"(())()\" → \"()\""],
    "O(n) time, O(1) auxiliary space, O(n) output. Valid parentheses input.",
    `string removeOuter(const string& s) {
    string out;
    int depth = 0;
    for (char ch : s) {
        if (ch == '(') {
            if (depth++ > 0) out += ch;
        } else if (--depth > 0) {
            out += ch;
        }
    }
    return out;
}`);

  teach("q_8_2",
    "Collect words in another vector, reverse it, and join.",
    "The word list duplicates the ranges already present in the string.",
    "Read from the right to choose word order, then copy each word forward.",
    `" a  b "
skip final space → b
skip two separators → a
join with one space → "b a"`,
    ["Where does the single separator get added? Why copy each word forwards?"],
    "Find a complete run of non-space characters before writing it.",
    ["\"   \" → \"\"","\"one\" → \"one\"","\"  C++   is fun \" → \"fun is C++\""],
    "O(n) time, O(1) auxiliary space, O(n) output.",
    `string reverseWords(const string& s) {
    string out;
    size_t end = s.size();
    while (end > 0) {
        while (end > 0 && s[end - 1] == ' ') --end;
        if (end == 0) break;
        size_t start = end;
        while (start > 0 && s[start - 1] != ' ') --start;
        if (!out.empty()) out += ' ';
        out.append(s, start, end - start);
        end = start;
    }
    return out;
}`);

  teach("q_8_3",
    "Enumerate substrings, convert them to integers, and compare the odd results.",
    "Most substrings have no chance of winning, and conversion can overflow.",
    "Circle odd endpoints and ask what keeping more digits to their left does.",
    `"35420"
from right: 0 even → 2 even → 4 even → 5 odd
keep full prefix → "35"`,
    ["Why does the farthest-right odd digit suffice?"],
    "Oddness depends only on the final digit.",
    ["\"2468\" → \"\"","\"7\" → \"7\"","very long digits ending in 9 → entire input"],
    "O(n) time, O(1) auxiliary space, O(n) output. Digit string without leading zeros.",
    `string largestOdd(const string& s) {
    for (size_t end = s.size(); end > 0; --end)
        if ((s[end - 1] - '0') % 2 == 1) return s.substr(0, end);
    return {};
}`);

  teach("q_9_1",
    "Try every prefix length separately.",
    "Long trials repeat comparisons from shorter trials.",
    "Write the words in rows and ask which column first invalidates agreement.",
    `flow
flop
fly
f,l agree in all rows
column 2: o,o,y differ → "fl"`,
    ["Why does the first mismatch rule out all longer prefixes?"],
    "Compare one column at a time and stop on the first end or mismatch.",
    ["[] → \"\"","[\"abc\",\"\"] → \"\"","[\"cat\",\"dog\"] → \"\""],
    "O(m(L+1)) worst-case time for m words and shortest length L, O(1) auxiliary space, O(L) output.",
    `string commonPrefix(const vector<string>& words) {
    if (words.empty()) return {};
    for (size_t i = 0; i < words[0].size(); ++i)
        for (const auto& word : words)
            if (i == word.size() || word[i] != words[0][i])
                return words[0].substr(0, i);
    return words[0];
}`);

  teach("q_9_2",
    "Compare equality for every pair of positions in both strings.",
    "The same letter relationships are checked repeatedly.",
    "Draw an arrow from each source letter to its destination.",
    `paper / title
p↔t, a↔i, p↔t again, e↔l, r↔e
All agree → true`,
    ["Which direction catches ab → cc? Which catches aa → bc?"],
    "At most one arrow may enter or leave any corresponding letter slot.",
    ["ab / cc → false","aa / bc → false","abba / baab → true"],
    "O(n+A) time, O(A) space, A=256 byte values.",
    `bool isomorphic(const string& s, const string& t) {
    if (s.size() != t.size()) return false;
    array<int, 256> forward, backward;
    forward.fill(-1);
    backward.fill(-1);
    for (size_t i = 0; i < s.size(); ++i) {
        unsigned char a = s[i], b = t[i];
        if ((forward[a] != -1 && forward[a] != b) ||
            (backward[b] != -1 && backward[b] != a)) return false;
        forward[a] = b;
        backward[b] = a;
    }
    return true;
}`);

  teach("q_9_3",
    "Build and compare each rotation separately.",
    "Each new comparison restarts even when a prefix of the target can be reused.",
    "Put two source copies end to end, then discuss how a partial match survives a mismatch.",
    `s=abcd, target=cdab
virtual scan: a b c d a b c
matched:      0 0 1 2 3 4
start 2, length 4 → true`,
    ["Why check equal lengths first? Why test only n start positions?"],
    "Each rotation is a length-n window in the doubled string.",
    ["abab / baba → true","aaaa / aaab → false","empty / empty → true"],
    "O(n) time and O(n) space with KMP. The tracker’s direct substring scan can be O(n²).",
    `bool isRotation(const string& s, const string& target) {
    if (s.size() != target.size()) return false;
    if (s.empty()) return true;
    size_t n = s.size();
    vector<size_t> prefix(n);
    for (size_t i = 1, matched = 0; i < n; ++i) {
        while (matched && target[i] != target[matched]) matched = prefix[matched - 1];
        if (target[i] == target[matched]) ++matched;
        prefix[i] = matched;
    }
    for (size_t i = 0, matched = 0; i < n + (n - 1); ++i) {
        char ch = s[i % n];
        while (matched && ch != target[matched]) matched = prefix[matched - 1];
        if (ch == target[matched]) ++matched;
        if (matched == n) return true;
    }
    return false;
}`);

  teach("q_10_1",
    "Sort both strings and compare them.",
    "Sorting reconstructs order when only multiplicity matters.",
    "Draw one signed ledger, adding for the left string and subtracting for the right.",
    `aabb / abbb
a: +2−1=+1
b: +2−3=−1
nonzero ledger → false`,
    ["Why would a set comparison accept both strings?"],
    "A character’s count difference is independent of its positions.",
    ["aabb / baba → true","aabb / abbb → false","aaa / aa → false"],
    "O(n+A) time, O(A) space, A=256 byte values.",
    `bool anagram(const string& s, const string& t) {
    if (s.size() != t.size()) return false;
    array<int, 256> difference{};
    for (size_t i = 0; i < s.size(); ++i) {
        ++difference[static_cast<unsigned char>(s[i])];
        --difference[static_cast<unsigned char>(t[i])];
    }
    return all_of(difference.begin(), difference.end(), [](int n) { return n == 0; });
}`);

  teach("q_10_2",
    "Count each character by rescanning the string.",
    "Each duplicate repeats an entire frequency query.",
    "Make one card per character and place it in a bin labeled by its count.",
    `tree → e:2, r:1, t:1
bucket 2:[e], bucket 1:[r,t]
read largest first → eert`,
    ["What actually goes inside each bin? How would a max-heap choose the next bin winner?"],
    "Visit frequency bins from n down to 1.",
    ["cccaaa → aaaccc with byte-order ties","zzzz → zzzz","empty → empty"],
    "O(n+A) time, O(n+A) auxiliary space, O(n) output. A=256. Heap alternative O(n+u log u) for u distinct characters.",
    `string frequencySort(const string& s) {
    array<size_t, 256> count{};
    for (unsigned char ch : s) ++count[ch];
    vector<string> buckets(s.size() + 1);
    for (size_t ch = 0; ch < count.size(); ++ch)
        if (count[ch]) buckets[count[ch]].push_back(static_cast<char>(ch));
    string out;
    out.reserve(s.size());
    for (size_t frequency = s.size(); frequency > 0; --frequency)
        for (char ch : buckets[frequency]) out.append(frequency, ch);
    return out;
}`);

  teach("q_10_3",
    "Push every opening onto a stack and read size after each change.",
    "Opening identities are irrelevant when the input is valid and has one bracket type.",
    "Ask what the stack size would be with blank cards.",
    `(()())
depth: 1 2 1 2 1 0
best:  1 2 2 2 2 2`,
    ["How is maximum depth different from number of openings?"],
    "Only the number of still-open parentheses matters.",
    ["a+b → 0","()() → 1","((1)) → 2"],
    "O(n) time, O(1) extra space. Valid input, non-parenthesis characters ignored.",
    `int nestingDepth(const string& s) {
    int depth = 0, best = 0;
    for (char ch : s) {
        if (ch == '(') best = max(best, ++depth);
        else if (ch == ')') --depth;
    }
    return best;
}`);

  teach("q_11_1",
    "Hard-code a branch for every type of pair.",
    "The same adjacent comparison identifies every valid subtractive case.",
    "Put numbers above XLIV and circle increasing neighbors.",
    `XLIV → 10,50,1,5
contributions −10,+50,−1,+5 → 44`,
    ["Why does IX subtract I while XI adds it? What input assumption makes a validation pass unnecessary?"],
    "Compare each symbol with its immediate successor.",
    ["III → 3","MCM → 1900","IV → 4"],
    "O(n) time, O(1) extra space. Valid Roman input.",
    `int romanValue(char ch) {
    switch (ch) {
        case 'I': return 1;
        case 'V': return 5;
        case 'X': return 10;
        case 'L': return 50;
        case 'C': return 100;
        case 'D': return 500;
        case 'M': return 1000;
        default: return 0;
    }
}
int fromRoman(const string& s) {
    int total = 0;
    for (size_t i = 0; i < s.size(); ++i) {
        int v = romanValue(s[i]);
        total += i + 1 < s.size() && v < romanValue(s[i + 1]) ? -v : v;
    }
    return total;
}`);

  teach("q_11_2",
    "Write repeated single symbols, then rewrite sequences such as IIII.",
    "Cleanup repeats the same special-case logic in each place.",
    "Add standard subtractive pairs to the available cards.",
    `944 → CM (900), remain 44
44 → XL (40), remain 4
4 → IV (4), remain 0
result CMXLIV`,
    ["Why does 900 come before 500? What happens if 4 and 9 are missing?"],
    "Choose the greatest fitting card, including subtractive pairs.",
    ["4 → IV","49 → XLIX","3999 → MMMCMXCIX"],
    "O(1+L) time, O(1) auxiliary space, O(L) output for L symbols. Standard range 1..3999.",
    `string toRoman(int value) {
    const pair<int, string_view> cards[] = {
        {1000,"M"}, {900,"CM"}, {500,"D"}, {400,"CD"}, {100,"C"},
        {90,"XC"}, {50,"L"}, {40,"XL"}, {10,"X"}, {9,"IX"}, {5,"V"},
        {4,"IV"}, {1,"I"}
    };
    string out;
    for (const auto& [amount, symbol] : cards)
        while (value >= amount) {
            value -= amount;
            out += symbol;
        }
    return out;
}`);

  teach("q_11_3",
    "Strip non-digits and call a conversion function.",
    "Filtering loses the stopping position and a built-in hides overflow.",
    "Draw separate stages for spaces, sign, digits and stop.",
    `" -42x9"
skip space; read minus
magnitude 0 → 4 → 42
x stops parsing → -42`,
    ["Why is the negative magnitude limit one larger? What does 12-3 parse to?"],
    "Before multiplying by ten, use (limit − digit)/10 as the safety boundary.",
    ["-2147483648 → INT_MIN","2147483648 → INT_MAX","+-12 → 0"],
    "O(n) worst-case time, O(1) extra space. Signed 32-bit bounds.",
    `int parseInt32(const string& s) {
    size_t i = 0;
    while (i < s.size() && s[i] == ' ') ++i;
    bool negative = false;
    if (i < s.size() && (s[i] == '+' || s[i] == '-')) negative = s[i++] == '-';
    long long limit = negative ? 2147483648LL : 2147483647LL;
    long long value = 0;
    while (i < s.size() && s[i] >= '0' && s[i] <= '9') {
        int digit = s[i++] - '0';
        if (value > (limit - digit) / 10) return negative ? INT32_MIN : INT32_MAX;
        value = value * 10 + digit;
    }
    return static_cast<int>(negative ? -value : value);
}`);

  teach("q_12_1",
    "Build a reversed copy and compare.",
    "Each comparison uses just one mirrored pair.",
    "Draw inward arrows and cross out certified pairs.",
    `abccba
(0,5) a=a → (1,4) b=b → (2,3) c=c
cross → true`,
    ["When should an odd-length input stop? Why does one mismatch suffice?"],
    "After a match, move both indices inward.",
    ["empty → true","Abba → false","abca → false"],
    "O(n) time, O(1) extra space. Exact, case-sensitive comparison.",
    `bool isPalindrome(const string& s) {
    for (size_t left = 0; left < s.size() / 2; ++left)
        if (s[left] != s[s.size() - 1 - left]) return false;
    return true;
}`);

  teach("q_12_2",
    "Test each substring for symmetry from scratch.",
    "Nested palindromes around one center repeat mirror checks.",
    "Explicitly draw a letter center and a gap center.",
    `cbbd
gap (1,2): b=b → best [1,2]
expand (0,3): c≠d → stop
letter centers find length 1 → bb`,
    ["Which center finds abba? Can a wider palindrome exist at a center after its inner pair fails?"],
    "Grow around every letter and every gap.",
    ["empty → empty","aaaa → aaaa","babad → bab with first-win ties"],
    "O(n²) time, O(1) auxiliary space, O(L) output. Center expansion is the core exercise. Manacher’s algorithm is a linear-time extension.",
    `string longestPalindrome(const string& s) {
    int n = static_cast<int>(ssize(s)), start = 0, best = 0;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) {
            if (r - l + 1 > best) {
                best = r - l + 1;
                start = l;
            }
            --l;
            ++r;
        }
    };
    for (int i = 0; i < n; ++i) {
        expand(i, i);
        expand(i, i + 1);
    }
    return s.substr(start, best);
}`);

  teach("q_12_3",
    "Grow a separate frequency table from every start.",
    "Neighboring starts rebuild many of the same suffixes.",
    "Count endings with at most K first, then ask what subtraction removes.",
    `abac, K=2
atMost(2) widths: 1,2,3,2 → 8
atMost(1) widths: 1,1,1,1 → 4
exactly 2 → 4: ab, ba, aba, ac`,
    ["Why add right-left+1 instead of 1? Why is at-most easier than exactly?"],
    "Every suffix of an at-most-K window is valid too.",
    ["aaaa, K=1 → 10","ab, K=3 → 0","abc, K=0 → 0"],
    "O(n+A) time, O(A) space, A=256 byte values. Count needs a wide integer.",
    `long long atMostDistinct(const string& s, int limit) {
    if (limit < 0) return 0;
    array<int, 256> frequency{};
    size_t left = 0;
    int distinct = 0;
    long long count = 0;
    for (size_t right = 0; right < s.size(); ++right) {
        if (frequency[static_cast<unsigned char>(s[right])]++ == 0) ++distinct;
        while (distinct > limit)
            if (--frequency[static_cast<unsigned char>(s[left++])] == 0) --distinct;
        count += right + 1 - left;
    }
    return count;
}
long long exactlyDistinct(const string& s, int k) {
    return k <= 0 ? 0 : atMostDistinct(s, k) - atMostDistinct(s, k - 1);
}`);
  teach("q_13_1",
    "Copy all elements into a new array whenever the collection grows.",
    "Each resize can relocate the whole row.",
    "Put four address-labeled boxes at scattered positions and ask what one box needs to know.",
    `A:4   B:1   C:9   D:2
head → A; A.next=B, B.next=C, C.next=D, D.next=null
head → 4 → 1 → 9 → 2 → null`,
    ["What information differs between the head pointer and the head node?"],
    "An arrow stores the address of the next box. Initialize the last arrow to null.",
    ["[] → null head","[7] → head.next is null","[7,7] → distinct node addresses"],
    "O(n) time and O(n) node storage, O(1) auxiliary space. The caller owns the returned chain.",
    `struct Node {
    int data;
    Node* next = nullptr;
};
Node* buildList(const vector<int>& values) {
    Node dummy{0};
    Node* tail = &dummy;
    for (int value : values) {
        tail->next = new Node{value};
        tail = tail->next;
    }
    return dummy.next;
}`);

  teach("q_13_2",
    "For each desired index, restart at head and walk to it.",
    "Reaching successive indices repeats the same prefix traversal.",
    "Keep a finger on the current box and ask its next address.",
    `4 → 1 → 9 → 2 → null
p visits 4,1,9,2, then null
head still points at 4`,
    ["How do you visit the last node without reading through null?"],
    "Advance a temporary pointer after using its current data.",
    ["[] → no output","[9] → 9 once","[4,4] → output both"],
    "O(n) time, O(1) extra space. Input is acyclic.",
    `void printList(const Node* head, ostream& out) {
    for (auto p = head; p; p = p->next) out << p->data << ' ';
}`, ["q_13_1"]);

  teach("q_13_3",
    "Copy the values into a vector and read its size.",
    "The copied values are irrelevant to length.",
    "Replace each visited box with one tally mark.",
    `5 → 8 → 13 → 21 → null
count: 0 → 1 → 2 → 3 → 4`,
    ["Which condition includes the tail? What happens if the chain is cyclic?"],
    "Count once at each non-null address, even when values repeat.",
    ["[] → 0","[9] → 1","[4,4] → 2"],
    "O(n) time, O(1) extra space. Acyclic chain.",
    `size_t listLength(const Node* head) {
    size_t length = 0;
    for (auto p = head; p; p = p->next) ++length;
    return length;
}`, ["q_13_1"]);

  teach("q_13_4",
    "Collect all data, then search the collection.",
    "The copy traverses even a suffix after a known hit.",
    "Ask what lets her stop when her finger hits the target.",
    `5 → 8 → 13 → 21, target 8
at 5, miss → visit 8, match → true
13 and 21 stay unvisited`,
    ["Why can this stop early? Could an ordinary singly linked list use array binary search?"],
    "Compare each current value before following the arrow.",
    ["[], x=5 → false","[1,2,3], x=3 → true","[4,4], x=3 → false"],
    "O(n) worst-case time, O(1) extra space.",
    `bool listContains(const Node* head, int value) {
    for (auto p = head; p; p = p->next)
        if (p->data == value) return true;
    return false;
}`, ["q_13_1"]);

  teach("q_14_1",
    "Allocate a new chain starting with the new value and copy the old nodes.",
    "Copying the old chain wastes work and changes node identity.",
    "Ask which single old address the new box needs.",
    `head → 10 → 20 → 30 → 40
5.next = old head
head = 5 → 10 → 20 → 30 → 40`,
    ["What happens if you overwrite head before saving the original chain?"],
    "Aim the new node’s next arrow at the old head.",
    ["insert 3 into [] → [3]","insert 1 into [1] → two distinct nodes"],
    "O(1) time and one new node.",
    `void insertHead(Node*& head, int value) {
    head = new Node{value, head};
}`, ["q_13_1"]);

  teach("q_14_2",
    "Copy the list with a placeholder at the desired index.",
    "Only one predecessor arrow needs editing.",
    "Mark the predecessor and draw the two new arrows before erasing the old one.",
    `1→2→3→4; append 5 → 1→2→3→4→5
insert 9 at position 2:
9.next = 2; 1.next = 9
1→9→2→3→4→5`,
    ["Which arrow must you set first? What does position n+1 mean?"],
    "The tail is the predecessor of an appended node. A 1-based slot at the start edits head.",
    ["[] + tail 7 → [7]","[1], insert 9 at 2 → [1,9]","[1], position 3 → unchanged"],
    "O(n) tail and worst-case position time, O(1) extra space plus one node. Positions are 1-based.",
    `void insertTail(Node*& head, int value) {
    Node** link = &head;
    while (*link) link = &(*link)->next;
    *link = new Node{value};
}
bool insertAt(Node*& head, int position, int value) {
    if (position < 1) return false;
    Node** link = &head;
    for (int i = 1; i < position; ++i) {
        if (!*link) return false;
        link = &(*link)->next;
    }
    *link = new Node{value, *link};
    return true;
}`, ["q_13_1"]);

  teach("q_14_3",
    "Copy all values except the one to remove.",
    "Copying throws away valid nodes whose links can stay as they are.",
    "For the tail, point to the arrow entering it before you erase it.",
    `1→2→3→4
head delete: head=2, free 1
walk to 3; set 3.next=null, free 4
result 2→3`,
    ["Why read the successor before deleting head? Which arrow changes on a one-node list?"],
    "Work with the arrow that points into the node you remove.",
    ["[] → no-op","[7] → [] for either operation","[7,8] delete tail → [7]"],
    "O(1) head time, O(n) tail time, O(1) auxiliary space.",
    `void deleteHead(Node*& head) {
    if (!head) return;
    Node* removed = head;
    head = head->next;
    delete removed;
}
void deleteTail(Node*& head) {
    Node** link = &head;
    if (!*link) return;
    while ((*link)->next) link = &(*link)->next;
    delete *link;
    *link = nullptr;
}`, ["q_13_1"]);

  teach("q_14_4",
    "Find the target, then walk from the head again to find its predecessor.",
    "The first search passed the predecessor already.",
    "Have her carry the incoming arrow alongside the target.",
    `1→2→3→4→2
position 3: 2.next=4, free 3 → 1→2→4→2
first value 2: 1.next=4, free first 2 → 1→4→2`,
    ["Which 2 should go? What if head is the matching node?"],
    "Find the incoming link, redirect it around the target, then delete.",
    ["[5], k=1 → []","[1,2], k=3 → unchanged","[2,2,3], x=2 → [2,3]"],
    "O(n) worst-case time, O(1) auxiliary space. First matching value and 1-based position.",
    `bool eraseLinked(Node** link) {
    if (!*link) return false;
    Node* removed = *link;
    *link = removed->next;
    delete removed;
    return true;
}
bool erasePosition(Node*& head, int position) {
    if (position < 1) return false;
    Node** link = &head;
    for (int i = 1; i < position && *link; ++i) link = &(*link)->next;
    return eraseLinked(link);
}
bool eraseFirst(Node*& head, int value) {
    Node** link = &head;
    while (*link && (*link)->data != value) link = &(*link)->next;
    return eraseLinked(link);
}`, ["q_13_1"]);

  teach("q_15_1",
    "Walk from the head whenever you need the previous node.",
    "Each backward step scans a prefix you already traversed.",
    "Draw a second arrow in each box and label both outer nulls.",
    `null ← 4 ↔ 1 ↔ 9 ↔ 2 → null
forward: 4,1,9,2
from tail backward: 2,9,1,4`,
    ["Which two links must be null? How do you verify a by-hand drawing in both directions?"],
    "A previous link saves a walk from head.",
    ["[] → null","[7] → both links null","[7,7] → distinct nodes linked in both directions"],
    "O(n) build time and O(n) node storage, O(1) auxiliary space.",
    `struct DNode {
    int data;
    DNode* prev = nullptr;
    DNode* next = nullptr;
};
DNode* buildDoubly(const vector<int>& values) {
    DNode* head = nullptr;
    DNode* tail = nullptr;
    for (int value : values) {
        auto node = new DNode{value, tail, nullptr};
        if (tail) tail->next = node;
        else head = node;
        tail = node;
    }
    return head;
}`);

  teach("q_15_2",
    "Rebuild the whole chain after an edit.",
    "Existing neighbors already give direct access to both affected directions.",
    "Check the edit by walking forward one step, then back.",
    `1↔3↔4↔5
insert 2 before 3: 1.next=2, 2.prev=1, 2.next=3, 3.prev=2
remove 2: 1.next=3, 3.prev=1
result 1↔3↔4↔5`,
    ["How many arrows change around a middle insert? What if the removed node is the head?"],
    "Restore both directions across the edited gap, with a head update when there is no predecessor.",
    ["insert before head → new head","delete sole node → null","delete tail → new tail.next is null"],
    "O(1) given a valid target node, O(n) if you must search. O(1) auxiliary space; insertion allocates one node.",
    `void insertBefore(DNode*& head, DNode* right, int value) {
    // A null right is used only when the list is empty.
    DNode* left = right ? right->prev : nullptr;
    auto node = new DNode{value, left, right};
    if (left) left->next = node;
    else head = node;
    if (right) right->prev = node;
}
void eraseNode(DNode*& head, DNode* node) {
    if (!node) return;
    if (node->prev) node->prev->next = node->next;
    else head = node->next;
    if (node->next) node->next->prev = node->prev;
    delete node;
}`, ["q_15_1"]);

  teach("q_15_3",
    "Make a new list in reverse order.",
    "Both reverse-direction links are already present in each original box.",
    "Swap two arrows on paper, then identify the still-unprocessed direction.",
    `1↔2↔3↔4
swap links on 1,2,3,4 in old next order
last processed=4 → new head
4↔3↔2↔1`,
    ["After swapping, which link takes you to the next unprocessed node?"],
    "Save original next before swapping or advance through the new prev.",
    ["[] → null","[7] → unchanged","[1,2] → 2↔1 with null end links"],
    "O(n) time, O(1) extra space.",
    `DNode* reverseDoubly(DNode* head) {
    DNode* newHead = nullptr;
    for (auto p = head; p; p = p->prev) {
        swap(p->prev, p->next);
        newHead = p;
    }
    return newHead;
}`, ["q_15_1"]);

  teach("q_16_1",
    "Count nodes, restart, and walk halfway.",
    "The separate count pass repeats the prefix walk.",
    "Pair every two fast moves with one slow move.",
    `1→2→3→4→5→null
(slow,fast): (1,1) → (2,3) → (3,5)
fast has no next → 3`,
    ["Which middle is returned on four nodes? Why check fast before fast->next?"],
    "Start both at head and let slow track half the steps of fast.",
    ["[] → null","[1,2] → 2","[1,2,3,4] → 3"],
    "O(n) time, O(1) extra space. Second middle on even length.",
    `Node* listMiddle(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`, ["q_13_1"]);

  teach("q_16_2",
    "Record every visited address in a hash set.",
    "Storing all history is avoidable because relative motion reveals a repeat.",
    "On a drawn ring, ask how the gap changes with each tick.",
    `1→2→3→4 with 4.next pointing to 2
(slow,fast): (1,1) → (2,3) → (3,2) → (4,4)
meeting at 4 → cycle`,
    ["Why compare addresses? Why does testing slow == fast before moving always give a false positive?"],
    "Inside the ring, fast gains one position on slow every tick.",
    ["one-node self-loop → true","[1,1,1] terminating → false","[] → false"],
    "O(n) time, O(1) extra space.",
    `Node* floydMeeting(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return slow;
    }
    return nullptr;
}
bool hasCycle(Node* head) {
    return floydMeeting(head) != nullptr;
}`, ["q_13_1"]);

  teach("q_16_3",
    "Store each address until one repeats.",
    "The set stores the entire path when a meeting already reveals a distance relationship.",
    "Mark head-to-entry and meeting-to-entry distances on one ring.",
    `1→2→3→4→2 (back)
first meet: 4
reset one to 1, keep other at 4
move both once → (2,2), entry 2`,
    ["Why can the first meeting differ from the entry? What does the extra distance fast traveled tell you?"],
    "At the meeting, slow’s total distance is a multiple of the loop length, so head-to-entry equals meeting-to-entry modulo that length.",
    ["acyclic → null","7→7 → 7","head already on cycle → head"],
    "O(n) time, O(1) extra space.",
    `Node* cycleEntry(Node* head) {
    Node* meeting = floydMeeting(head);
    if (!meeting) return nullptr;
    while (head != meeting) {
        head = head->next;
        meeting = meeting->next;
    }
    return head;
}`, ["q_16_2"]);

  teach("q_16_4",
    "Store the index at which each node was first seen.",
    "Those indices are unnecessary once you have any node on the ring.",
    "Freeze one pointer at the meeting and take a full lap.",
    `1→2→3→4→2 (back), meet at 4
from 4: step 1→2, step 2→3, step 3→4
length 3`,
    ["Why can you start counting at any node in the loop? What result should an acyclic list give?"],
    "Count until you return to the same address, including the returning step.",
    ["acyclic → 0","self-loop → 1","two-node loop → 2"],
    "O(n) time, O(1) extra space.",
    `int cycleLength(Node* head) {
    Node* meeting = floydMeeting(head);
    if (!meeting) return 0;
    int length = 1;
    for (auto p = meeting->next; p != meeting; p = p->next) ++length;
    return length;
}`, ["q_16_2"]);

  teach("q_17_1",
    "Copy values to a vector and build a new reversed list.",
    "The nodes are usable as-is, and a copy changes their identities.",
    "Draw a fence between the reversed prefix and untouched suffix.",
    `1→2→3→4
prev/current after each stitch: 1/2, 2/3, 3/4, 4/null
finished 4→3→2→1→null
recursive calls 1→2→3→4; unwind, adding 3,2,1`,
    ["Which original arrow must survive each iteration? Where does recursive code break the old forward link?"],
    "Save current.next, aim current.next backward, and move both cursors.",
    ["[] → []","[7] → unchanged","[1,2] → 2→1→null"],
    "O(n) time for both. Iteration O(1) extra space, recursion O(n) call-stack space. Input acyclic.",
    `Node* reverseList(Node* head) {
    Node* previous = nullptr;
    while (head) {
        Node* next = head->next;
        head->next = previous;
        previous = head;
        head = next;
    }
    return previous;
}
Node* reverseRecursive(Node* head) {
    if (!head || !head->next) return head;
    Node* newHead = reverseRecursive(head->next);
    head->next->next = head;
    head->next = nullptr;
    return newHead;
}`, ["q_13_1"]);

  teach("q_17_2",
    "Copy every value and compare the vector inward.",
    "The second half can temporarily supply the reversed order using existing nodes.",
    "Ask her to say which links must be restored even after a mismatch.",
    `1→2→2→1
end of first half at position 2
reverse suffix to 1→2; compare (1,1), (2,2)
reverse suffix again and reconnect → original, true`,
    ["For odd length, where does the center go? Does an early mismatch let you skip restoration?"],
    "Find the end of the first half and compare only as many nodes as the second half contains.",
    ["[] → true","[1,2,1] → true with original links","[1,2,3,1] → false with original links"],
    "O(n) time, O(1) extra space.",
    `bool listPalindrome(Node* head) {
    if (!head) return true;
    Node* half = head;
    Node* fast = head;
    while (fast->next && fast->next->next) {
        half = half->next;
        fast = fast->next->next;
    }
    Node* reversed = reverseList(half->next);
    bool equal = true;
    Node* left = head;
    for (Node* right = reversed; right; right = right->next) {
        if (left->data != right->data) equal = false;
        left = left->next;
    }
    half->next = reverseList(reversed);
    return equal;
}`, ["q_17_1"]);

  teach("q_17_3",
    "Build fresh odd-position and even-position lists.",
    "The old nodes already give the next same-parity address via two hops.",
    "Draw two lines of original node IDs and remember the first even node.",
    `1→2→3→4→5 (these are positions)
odd links 1→3→5; even links 2→4
join 5→2; result 1→3→5→2→4`,
    ["Is parity based on values or positions? Why save evenHead when starting?"],
    "Maintain one tail for each chain and append the stable even chain after the odd chain.",
    ["[] → []","[7,8] → unchanged","[2,9,4,7] → [2,4,9,7]"],
    "O(n) time, O(1) extra space.",
    `Node* oddEvenList(Node* head) {
    if (!head) return nullptr;
    Node* odd = head;
    Node* even = head->next;
    Node* evenHead = even;
    while (even && even->next) {
        odd->next = even->next;
        odd = odd->next;
        even->next = odd->next;
        even = even->next;
    }
    odd->next = evenHead;
    return head;
}`, ["q_13_1"]);

  teach("q_17_4",
    "Find length first, then start over to reach the predecessor.",
    "Two walkers can carry the distance-to-end in one pass.",
    "Use a dummy and measure the gap in links.",
    `D→1→2→3→4→5, n=2
after gap: (slow,fast)=(D,2)
(1,3) → (2,4) → (3,5)
remove slow.next=4 → 1→2→3→5`,
    ["What happens when n equals the list length? Why stop fast at the last node?"],
    "A gap of n links puts slow exactly one before the target when fast is last.",
    ["[8], n=1 → []","[1,2], n=2 → [2]","[1,2], n=3 → unchanged"],
    "O(n) time, O(1) auxiliary space.",
    `Node* removeNthFromEnd(Node* head, int n) {
    if (n <= 0) return head;
    Node dummy{0, head};
    Node* fast = &dummy;
    Node* slow = &dummy;
    for (int i = 0; i < n; ++i) {
        fast = fast->next;
        if (!fast) return head;
    }
    while (fast->next) {
        fast = fast->next;
        slow = slow->next;
    }
    Node* removed = slow->next;
    slow->next = removed->next;
    delete removed;
    return dummy.next;
}`, ["q_13_1"]);

  teach("q_18_1",
    "Convert the list to an integer, add one, and rebuild it.",
    "Conversion stores the whole number and may overflow, although each carry is at most one.",
    "Label the units end and ask how to reach it first.",
    `1→2→9→9 represents 1299
reverse → 9→9→2→1
9+1→0 carry; 9+1→0 carry; 2+1→3 stop
reverse → 1→3→0→0`,
    ["When do you need an extra node? Why can the carry stop before you visit every digit?"],
    "Move from units to most significant, propagating only the carry.",
    ["[9,9] → [1,0,0]","[0] → [1]","[1,2,3] → [1,2,4]"],
    "O(n) time, O(1) auxiliary space plus one possible new node. Input is nonempty, most-significant digit first.",
    `Node* addOne(Node* head) {
    head = reverseList(head);
    Node* p = head;
    Node* last = nullptr;
    int carry = 1;
    while (p && carry) {
        int sum = p->data + carry;
        p->data = sum % 10;
        carry = sum / 10;
        last = p;
        p = p->next;
    }
    if (carry) last->next = new Node{carry};
    return reverseList(head);
}`, ["q_17_1"]);

  teach("q_18_2",
    "Convert both lists to integers and add them.",
    "Numeric conversion can overflow even though each digit addition is small.",
    "Align the two heads at the units column and draw one carry box.",
    `[9,9,1] + [1,0,2] represents 199+201
9+1=10 → 0, carry 1
9+0+1=10 → 0, carry 1
1+2+1=4 → 4
output [0,0,4]`,
    ["What value does an exhausted list contribute? When can you exit if both lists have ended?"],
    "Emit sum%10 and pass sum/10 on for each column.",
    ["[9,9], [1] → [0,0,1]","[0], [0] → [0]","[1], [1,2,3] → [2,2,3]"],
    "O(max(n,m)) time, O(1) auxiliary space, O(max(n,m)+1) output. Least-significant digits first.",
    `Node* addLists(const Node* a, const Node* b) {
    Node dummy{0};
    Node* tail = &dummy;
    int carry = 0;
    while (a || b || carry) {
        int sum = carry + (a ? a->data : 0) + (b ? b->data : 0);
        tail->next = new Node{sum % 10};
        tail = tail->next;
        carry = sum / 10;
        if (a) a = a->next;
        if (b) b = b->next;
    }
    return dummy.next;
}`, ["q_13_1"]);

  teach("q_18_3",
    "Compare every node in one list with every node in the other.",
    "Each candidate repeats a walk down the other chain.",
    "Draw the shared tail only once, then balance the unequal prefixes by swapping starts.",
    `A: 1→2→8→9; B: 3→8→9 (shared 8,9)
(A cursor,B cursor): (1,3),(2,8),(8,9),(9,null),(null,1),(3,2),(8,8)
meeting at the shared 8`,
    ["Why compare addresses rather than values? What do both pointers equal if there is no shared tail?"],
    "Each pointer traverses both total list lengths in opposite order.",
    ["equal values in separate nodes → null","both heads are one shared node → that node","one list empty → null"],
    "O(n+m) time, O(1) extra space. Both lists are acyclic.",
    `const Node* intersectionNode(const Node* a, const Node* b) {
    const Node* left = a;
    const Node* right = b;
    while (left != right) {
        left = left ? left->next : b;
        right = right ? right->next : a;
    }
    return left;
}`, ["q_13_1"]);
  teach("q_19_1",
    "Insert and erase at the front of an array.",
    "Each operation shifts elements whose order never changes.",
    "Slide a top marker at the back and ask what an empty marker means.",
    `capacity 4; push 5,8,9,2 → [5,8,9,2], size 4
pop → 2; then pop → 9
peek → 8, size 2`,
    ["Which operation changes the count before reading? What happens at capacity?"],
    "Let size be one past the top index.",
    ["pop empty → no value","capacity 0 rejects every push","capacity 1 push twice → second rejected"],
    "O(1) per operation, O(capacity) storage and construction time.",
    `class ArrayStack {
    vector<int> slots;
    size_t used = 0;
public:
    explicit ArrayStack(size_t capacity) : slots(capacity) {}
    bool push(int value) {
        if (used == slots.size()) return false;
        slots[used++] = value;
        return true;
    }
    optional<int> top() const {
        if (used == 0) return nullopt;
        return slots[used - 1];
    }
    optional<int> pop() {
        if (used == 0) return nullopt;
        return slots[--used];
    }
};`);

  teach("q_19_2",
    "Remove the front element by shifting everyone left.",
    "Each dequeue moves other entries that can stay in place.",
    "Draw slots as a ring and separate logical order from physical order.",
    `capacity 3; push 10,20 → [10,20,_]
pop 10: front=1, size=1
push 30,40 → [40,20,30], front=1
logical order 20,30,40`,
    ["Why can front coincide with the next insertion slot on both full and empty queues?"],
    "Use (front + size) % capacity for the insertion slot.",
    ["capacity 0 rejects pushes","capacity 1 pop then reuse slot","enqueue on full → reject"],
    "O(1) per operation, O(capacity) storage and construction time.",
    `class ArrayQueue {
    vector<int> slots;
    size_t first = 0, used = 0;
public:
    explicit ArrayQueue(size_t capacity) : slots(capacity) {}
    bool push(int value) {
        if (used == slots.size()) return false;
        slots[(first + used) % slots.size()] = value;
        ++used;
        return true;
    }
    optional<int> front() const {
        if (used == 0) return nullopt;
        return slots[first];
    }
    optional<int> pop() {
        if (used == 0) return nullopt;
        int value = slots[first];
        first = (first + 1) % slots.size();
        --used;
        return value;
    }
};`);

  teach("q_19_3",
    "Leave every push at the back, then rotate before each top or pop.",
    "Repeated peeks redo the same search for the newest value.",
    "Ask which operation should pay for moving the new value to the front.",
    `push 4 → [4]
push 1 → [4,1] → [1,4]
push 9 → [9,1,4], push 2 → [2,9,1,4]
pop front → 2`,
    ["Why save the initial queue size before rotating? What if we rotate the new value too?"],
    "After pushing, move each previously queued item to the back once.",
    ["pop empty → absent","push 1,2 then pop twice → 2,1","peek twice → same result"],
    "O(n) push, O(1) top and pop, O(n) storage.",
    `class StackFromQueue {
    queue<int> q;
public:
    void push(int value) {
        size_t previous = q.size();
        q.push(value);
        for (size_t i = 0; i < previous; ++i) {
            int first = q.front();
            q.pop();
            q.push(first);
        }
    }
    optional<int> top() const {
        if (q.empty()) return nullopt;
        return q.front();
    }
    optional<int> pop() {
        auto value = top();
        if (value) q.pop();
        return value;
    }
};`);

  teach("q_19_4",
    "Move elements back and forth between stacks on every dequeue.",
    "Old entries cross between the stacks more often than needed.",
    "Set a separate inbox and outbox on the board.",
    `push 1,2,3: inbox [1,2,3]
transfer → outbox [3,2,1] (top right)
pop 1; push 4 to inbox
front remains 2, then 3, then 4`,
    ["Why delay transfer until the outbox is empty? How many transfers can a single item make?"],
    "The outbox holds older items in serving order.",
    ["empty pop → absent","after push 1,2 and pop 1, push 3 → next is 2","push 0, pop → 0"],
    "O(1) amortized per operation. A single transfer costs O(n), storage O(n).",
    `class QueueFromStacks {
    stack<int> input, output;
    void refill() {
        if (!output.empty()) return;
        while (!input.empty()) {
            output.push(input.top());
            input.pop();
        }
    }
public:
    void push(int value) { input.push(value); }
    optional<int> front() {
        refill();
        if (output.empty()) return nullopt;
        return output.top();
    }
    optional<int> pop() {
        auto value = front();
        if (value) output.pop();
        return value;
    }
};`);

  teach("q_20_1",
    "Put the stack top at the tail of a singly linked list.",
    "Each pop needs a scan to recover the predecessor.",
    "Ask which end is already reachable and can be unlinked in O(1).",
    `push 4,9,2,5 → 5→2→9→4
pop 5 → 2→9→4
peek → 2`,
    ["Why does a tail pointer alone fail to make singly linked tail deletion constant time?"],
    "The head is the newest element, so grow and shrink at head.",
    ["empty pop → absent","push and pop one node → empty","duplicate values pop independently"],
    "O(1) per stack operation, O(n) storage; destruction O(n).",
    `class LinkedStack {
    Node* head = nullptr;
public:
    LinkedStack() = default;
    LinkedStack(const LinkedStack&) = delete;
    LinkedStack& operator=(const LinkedStack&) = delete;
    ~LinkedStack() { while (head) pop(); }
    void push(int value) { head = new Node{value, head}; }
    optional<int> top() const {
        if (!head) return nullopt;
        return head->data;
    }
    optional<int> pop() {
        if (!head) return nullopt;
        Node* old = head;
        head = head->next;
        int value = old->data;
        delete old;
        return value;
    }
};`, ["q_13_1"]);

  teach("q_20_2",
    "Keep only a head pointer and scan to the tail for each enqueue.",
    "Each enqueue walks the same prefix.",
    "Draw front and tail arrows, including the instant the only node is removed.",
    `push 4,9,2,5 → head 4→9→2→5 tail
pop 4 → head 9, tail 5 unchanged
pop 9,2,5 → both pointers null`,
    ["Why set tail to null after the last pop? Where does the next enqueue link?"],
    "Enqueue at tail, dequeue at head, and change both on empty transitions.",
    ["empty pop → absent","pop sole node then enqueue 8 → head=tail=8","push 0 then pop → 0"],
    "O(1) per queue operation, O(n) storage; destruction O(n).",
    `class LinkedQueue {
    Node* head = nullptr;
    Node* tail = nullptr;
public:
    LinkedQueue() = default;
    LinkedQueue(const LinkedQueue&) = delete;
    LinkedQueue& operator=(const LinkedQueue&) = delete;
    ~LinkedQueue() { while (head) pop(); }
    void push(int value) {
        auto node = new Node{value};
        if (tail) tail->next = node;
        else head = node;
        tail = node;
    }
    optional<int> front() const {
        if (!head) return nullopt;
        return head->data;
    }
    optional<int> pop() {
        if (!head) return nullopt;
        Node* old = head;
        head = head->next;
        if (!head) tail = nullptr;
        int value = old->data;
        delete old;
        return value;
    }
};`, ["q_13_1"]);

  teach("q_20_3",
    "Count opens and closes by type.",
    "Counts discard nesting order. Repeatedly deleting a matched adjacent pair rescans the string.",
    "Draw the newest unmatched opening above the other openings.",
    `([{}])
'(' → one opening; '[' → two; '{' → three
'}' pops {; ']' pops [; ')' pops (
empty at end → true`,
    ["Why does ([)] defeat total counts? Why check emptiness before reading a closing bracket’s match?"],
    "Only the most recent unmatched opening may match the current close.",
    ["([)] → false","] → false","(( → false"],
    "O(n) time, O(n) extra space. Bracket-only input.",
    `bool bracketsBalanced(const string& s) {
    stack<char> open;
    for (char ch : s) {
        if (ch == '(' || ch == '[' || ch == '{') {
            open.push(ch);
        } else {
            if (open.empty()) return false;
            char required = ch == ')' ? '(' : ch == ']' ? '[' : '{';
            if (open.top() != required) return false;
            open.pop();
        }
    }
    return open.empty();
}`);

  teach("q_20_4",
    "Scan the stack every time getMin is called.",
    "Most calls reevaluate the same history.",
    "Add a sticky note containing the running minimum at every depth.",
    `push 5,3,3,7
pairs (5,5),(3,3),(3,3),(7,3)
pop 7 then one 3 → top pair (3,3)
pop other 3 → (5,5)`,
    ["Why does popping one copy of the minimum leave the other copy available?"],
    "Store the old minimum right next to each value at its depth.",
    ["getMin empty → absent","push 2,2 then pop one → min 2","push 5,1 then pop 1 → min 5"],
    "O(1) per operation, O(n) storage.",
    `class MinStack {
    stack<pair<int, int>> values;
public:
    void push(int value) {
        int least = values.empty() ? value : min(value, values.top().second);
        values.emplace(value, least);
    }
    optional<int> getMin() const {
        if (values.empty()) return nullopt;
        return values.top().second;
    }
    optional<int> top() const {
        if (values.empty()) return nullopt;
        return values.top().first;
    }
    optional<int> pop() {
        auto value = top();
        if (value) values.pop();
        return value;
    }
};`);

  teach("q_21_1",
    "From each index, scan right to the first greater value.",
    "Many positions reconsider candidates a closer larger value already dominates.",
    "Draw the candidate stack right-to-left and ask why a popped value cannot win later.",
    `[2,1,2,4,3]
right→left: 3→none; 4 pops 3→none
2→4; 1→2; left 2 pops 1 and equal 2→4
answer [4,2,4,-1,-1]`,
    ["Why pop equal values? Why does the remaining top give the nearest greater, rather than the greatest value?"],
    "A closer value at least as large displaces a farther candidate.",
    ["[2,2,2] → all -1","[1,2,3] → [2,3,-1]","[3,2,1] → all -1"],
    "O(n) time, O(n) auxiliary space, O(n) output. Returns a next-greater value for every position.",
    `vector<int> nextGreater(const vector<int>& a) {
    vector<int> answer(a.size(), -1);
    stack<int> candidates;
    for (int i = static_cast<int>(ssize(a)) - 1; i >= 0; --i) {
        while (!candidates.empty() && candidates.top() <= a[i]) candidates.pop();
        if (!candidates.empty()) answer[i] = candidates.top();
        candidates.push(a[i]);
    }
    return answer;
}`);

  teach("q_21_2",
    "Try up to n−1 circular steps from each index.",
    "Many starts search the same wrapped suffix.",
    "Draw two copies on paper and ask which pass writes answers.",
    `[3,1,2,1]
first reverse pass fills candidates from the wrapped copy
original i=3 (1) → 3 across wrap
i=2 (2) → 3; i=1 (1) → 2; i=0 (3) → none
answer [-1,2,3,3]`,
    ["How does strict comparison prevent matching yourself on a wrap? When is modulo safe?"],
    "Build the wrapped candidates before assigning results to the original copy.",
    ["[] → []","[7] → [-1]","[2,2] → [-1,-1]"],
    "O(n) time, O(n) auxiliary space and output.",
    `vector<int> nextGreaterCircular(const vector<int>& a) {
    auto n = ssize(a);
    vector<int> answer(a.size(), -1);
    stack<int> candidates;
    for (auto step = 2 * n; step > 0; --step) {
        auto i = (step - 1) % n;
        while (!candidates.empty() && candidates.top() <= a[i]) candidates.pop();
        if (step <= n && !candidates.empty()) answer[i] = candidates.top();
        candidates.push(a[i]);
    }
    return answer;
}`);

  teach("q_21_3",
    "Scan each suffix for the first strictly smaller value.",
    "The same blocked candidates are reconsidered for multiple left positions.",
    "Compare the greater and smaller rules on equal values first.",
    `[4,8,5,2,25]
right→left: 25→none; 2 pops 25→none
5→2; 8→5; 4 pops 8,5→2
answer [2,5,2,-1,-1]`,
    ["Why pop a value equal to the current one? Why keep 2 after processing 5?"],
    "A nearer, smaller value can replace a farther, larger value on the candidate stack.",
    ["[2,2] → [-1,-1]","[3,2,1] → [2,1,-1]","[1,2,3] → all -1"],
    "O(n) time, O(n) auxiliary space and output.",
    `vector<int> nextSmaller(const vector<int>& a) {
    vector<int> answer(a.size(), -1);
    stack<int> candidates;
    for (int i = static_cast<int>(ssize(a)) - 1; i >= 0; --i) {
        while (!candidates.empty() && candidates.top() >= a[i]) candidates.pop();
        if (!candidates.empty()) answer[i] = candidates.top();
        candidates.push(a[i]);
    }
    return answer;
}`);

  teach("q_21_4",
    "Scan the suffix for each queried index and count every larger value.",
    "Many queries reread overlapping suffixes. A nearest-greater stack discards real contributors.",
    "Keep the direct scan as the first draft, then turn the suffix into a rank-frequency notebook.",
    `a=[3,4,2,7,5], queries=[0,2]
scan right to left: before 2, seen {7,5} → 2 greater
before 3, seen {4,2,7,5}; ≤3 count=1 → 3 greater
answers [3,2]`,
    ["Why can a monotonic stack lose information here? How do you exclude equal values from the count?"],
    "Maintain frequencies of all visited suffix values and compute seen minus the count at or below this rank.",
    ["[2,2,2], q=[0] → [0]","[1,2,3], q=[0,2] → [2,0]","repeated query → repeated answer"],
    "Reference extension: O(n log n + q) time, O(n) auxiliary space, O(q) output. Direct tracker scan: O(nq) worst-case time with O(1) auxiliary space.",
    `vector<int> countGreaterRight(const vector<int>& a, const vector<int>& queries) {
    vector<int> ranks = a;
    sort(ranks.begin(), ranks.end());
    ranks.erase(unique(ranks.begin(), ranks.end()), ranks.end());
    auto distinct = ssize(ranks);
    vector<int> tree(ranks.size() + 1), countByIndex(a.size());
    int seen = 0;
    for (auto end = ssize(a); end > 0; --end) {
        auto i = end - 1;
        auto rank = lower_bound(ranks.begin(), ranks.end(), a[i]) - ranks.begin() + 1;
        int atMost = 0;
        for (auto j = rank; j > 0; j -= j & -j) atMost += tree[j];
        countByIndex[i] = seen - atMost;
        ++seen;
        for (auto j = rank; j <= distinct; j += j & -j) ++tree[j];
    }
    vector<int> answer;
    answer.reserve(queries.size());
    for (int i : queries) answer.push_back(countByIndex[i]);
    return answer;
}`);

  teach("q_22_1",
    "Find the tallest wall on both sides of every bar by rescanning.",
    "Adjacent bars reuse the same wall peaks.",
    "Draw the current best boundary on both sides and ask which side is already certified.",
    `[3,0,2,0,4]
process 3 → leftMax=3, add 0
process 0,2,0 from left → add 3,1,3
at 4 add 0 → total 7`,
    ["Why is the smaller known boundary sufficient? Why does the water above a bar never go negative?"],
    "When processing the lower endpoint, the opposite side already supplies a wall at least that high.",
    ["[1,2,3] → 0","[3,0,3] → 3","[] → 0"],
    "O(n) time, O(1) extra space. Nonnegative heights.",
    `long long trappedWater(const vector<int>& height) {
    int left = 0, right = static_cast<int>(ssize(height)) - 1;
    int leftMax = 0, rightMax = 0;
    long long water = 0;
    while (left <= right) {
        if (height[left] <= height[right]) {
            leftMax = max(leftMax, height[left]);
            water += leftMax - height[left++];
        } else {
            rightMax = max(rightMax, height[right]);
            water += rightMax - height[right--];
        }
    }
    return water;
}`);

  teach("q_22_2",
    "Repeatedly scan for neighboring collisions and erase destroyed rocks.",
    "Old survivors are reconsidered after each deletion and suffixes shift.",
    "Bring in one incoming rock and ask when it could reach the last survivor.",
    `[10,2,-5,-10,4]
10,2 survive; -5 removes 2 then dies to 10
-10 and 10 both disappear
4 survives → [4]`,
    ["When can two opposite signs move apart? Why might one incoming rock collide repeatedly?"],
    "Only an incoming negative and a positive survivor at the top can meet.",
    ["[8,-8] → []","[-2,3] → unchanged","[10,2,-5] → [10]"],
    "O(n) time, O(1) auxiliary space if the returned vector doubles as the stack, O(n) output capacity.",
    `vector<int> collide(const vector<int>& a) {
    vector<int> survivors;
    for (int incoming : a) {
        bool alive = true;
        while (alive && incoming < 0 && !survivors.empty() && survivors.back() > 0) {
            long long strength = -static_cast<long long>(incoming);
            if (survivors.back() < strength) survivors.pop_back();
            else {
                if (survivors.back() == strength) survivors.pop_back();
                alive = false;
            }
        }
        if (alive) survivors.push_back(incoming);
    }
    return survivors;
}`);

  teach("q_22_3",
    "Walk back from every day to count consecutive prices at most today’s.",
    "Earlier low prices get counted again even after a nearer high price subsumes them.",
    "Draw a barrier at the nearest strictly greater day.",
    `prices [100,80,60,70,60,75]
nearest greater index −1,0,1,1,3,1
spans 1,1,1,2,1,4`,
    ["Why are equal prices popped? Why does the span stop at the first greater day even if lower days exist beyond it?"],
    "Keep greater day indices and use today minus the nearest surviving index.",
    ["[3,3,3] → [1,2,3]","[4,3,2] → [1,1,1]","[1,2,3] → [1,2,3]"],
    "O(n) total time, O(n) auxiliary space and output.",
    `vector<int> stockSpans(const vector<int>& prices) {
    vector<int> answer;
    stack<int> days;
    for (int i = 0; i < ssize(prices); ++i) {
        while (!days.empty() && prices[days.top()] <= prices[i]) days.pop();
        answer.push_back(i - (days.empty() ? -1 : days.top()));
        days.push(i);
    }
    return answer;
}`);

  teach("q_23_1",
    "Try every interval and track its shortest bar.",
    "Overlapping intervals repeatedly check which height limits them.",
    "Pick one bar and find the widest region it can support.",
    `[2,1,5,6,2,3]
at i=1 finalize h=2,w=1
at i=4 pop h=6,w=1, then h=5,w=2 → area 10
flush h=3,2,1 at end; best stays 10`,
    ["After popping height h, why is width right−left−1? What happens at the end of an increasing histogram?"],
    "A shorter bar closes rectangles whose height is still on the stack. The new top gives the left blocking boundary.",
    ["[] → 0","[2,2,2] → 6","[1,2,3,4] → 6"],
    "O(n) time, O(n) auxiliary space. Heights nonnegative.",
    `long long histogramArea(const vector<int>& height) {
    int n = static_cast<int>(ssize(height));
    stack<int> bars;
    long long best = 0;
    for (int right = 0; right <= n; ++right) {
        while (!bars.empty() &&
               (right == n || height[bars.top()] >= height[right])) {
            int h = height[bars.top()];
            bars.pop();
            int left = bars.empty() ? -1 : bars.top();
            best = max(best, 1LL * h * (right - left - 1));
        }
        if (right < n) bars.push(right);
    }
    return best;
}`);

  teach("q_23_2",
    "Enumerate every rectangle and inspect its cells.",
    "Rectangles with the same bottom repeatedly count the same upward columns.",
    "Fix a bottom row and draw a histogram of consecutive ones reaching it.",
    `rows 101 / 111
bottom row 0: heights [1,0,1] → best 1
bottom row 1: heights [2,1,2] → max 3 across all columns
answer 3`,
    ["Why reset a column’s height on zero? Why does trying every bottom row cover every candidate?"],
    "An all-ones rectangle with bottom row r is exactly a rectangle under that row’s histogram.",
    ["all zeros → 0","[[1,1],[1,1]] → 4","[[1],[0],[1]] → 1"],
    "O(rows×cols) time, O(cols) auxiliary space. Rectangular grid of 0s and 1s.",
    `long long maximalRectangle(const vector<vector<int>>& matrix) {
    if (matrix.empty()) return 0;
    vector<int> height(matrix[0].size());
    long long best = 0;
    for (const auto& row : matrix) {
        for (size_t c = 0; c < row.size(); ++c)
            height[c] = row[c] == 0 ? 0 : height[c] + 1;
        best = max(best, histogramArea(height));
    }
    return best;
}`, ["q_23_1"]);

  teach("q_23_3",
    "Recompute the maximum across the k entries of every window.",
    "Adjacent windows share k−1 values.",
    "Draw two erasers: one removes expired indices at the front, and one removes dominated candidates at the back.",
    `[4,1,3,2,5], k=3
window 0..2: deque indices [0,2] → 4
window 1..3: expire 0, deque [2,3] → 3
window 2..4: 5 dominates, deque [4] → 5`,
    ["Why do we store indices instead of values? Why is it safe to drop an older equal maximum?"],
    "Maintain live indices in decreasing value order, so the first index holds the maximum.",
    ["[2,2,1], k=2 → [2,2]","k=1 → copy of input","k>n → []"],
    "O(n) time, O(k) auxiliary space, O(n−k+1) output for valid k.",
    `vector<int> slidingMax(const vector<int>& a, int k) {
    if (k <= 0 || k > ssize(a)) return {};
    deque<int> live;
    vector<int> answer;
    for (int i = 0; i < ssize(a); ++i) {
        if (!live.empty() && live.front() <= i - k) live.pop_front();
        while (!live.empty() && a[live.back()] <= a[i]) live.pop_back();
        live.push_back(i);
        if (i >= k - 1) answer.push_back(a[live.front()]);
    }
    return answer;
}`);

  teach("q_24_1",
    "Enumerate all starts with a growing sum.",
    "Every end needs only the strongest predecessor.",
    "Hand over a fresh array and ask her to label two boxes before coding.",
    `[-4,5,-2,4,-9]
ending −4,5,3,7,−2
best   −4,5,5,7,7 → 7`,
    ["What does each box mean? Which result should we get for all negative values?"],
    "Compare continuing with restarting at the current element.",
    ["[-5,-2,-8] → -2","[1,-2,3] → 3"],
    "O(n) time, O(1) extra space.",
    ``, ["q_5_3"]);

  teach("q_24_2",
    "Test every pair of substring endpoints.",
    "Wider candidates repeat the same mirror pairs at a center.",
    "Use a new example where the winning length is even.",
    `zaabz
gap (1,2): a=a → "aa"; grow to z/b → stop
letter centers give length 1, so answer "aa"`,
    ["Can a single center definition handle both parities? Why can expansion stop after a mismatch?"],
    "Each palindrome has exactly one letter or gap center.",
    ["abba → abba","aba → aba","empty → empty"],
    "O(n²) time, O(1) auxiliary space, O(L) output.",
    ``, ["q_12_2"]);

  teach("q_24_3",
    "Use a copied list to reverse and visited addresses for cycle detection.",
    "Both tasks can retain just two or three active pointers.",
    "Use separate cyclic and acyclic drawings and ask which can safely be reversed.",
    `Acyclic 4→1→9→2→null: Floyd fast reaches null
reverse A: prev/current 4/1,1/9,9/2,2/null → 2→9→1→4
separate 4→1→9→2→1: slow/fast meet at 2`,
    ["Which next link do you save before reversing? Why check for a cycle on a separate drawing?"],
    "For Floyd compare node addresses. For reversal preserve the unprocessed chain.",
    ["self-loop → cycle true","terminating [4,4] → cycle false","reverse [] → null"],
    "Each algorithm O(n) time and O(1) extra space for the iterative reversal.",
    ``, ["q_16_2","q_17_1"]);

  teach("q_24_4",
    "Count bracket types or scan every numeric suffix.",
    "Counts lose nesting order, and suffix scans reconsider dominated candidates.",
    "Ask her to give the invariant before touching either stack.",
    `brackets "([])": push (, [, pop [, ( → balanced
NGE input [1,3,2,4], from right: 4→none, 2→4, 3 pops 2→4, 1→3
output [3,4,4,-1]`,
    ["Which opening can match a close? Why can a candidate be popped without producing an answer?"],
    "One stack tracks unmatched openings. The other keeps useful greater candidates.",
    ["([)] → false","] → false","[2,2] → [-1,-1]"],
    "O(n+m) total time, O(n+m) worst-case auxiliary space across the two tasks.",
    ``, ["q_20_3","q_21_1"]);

  teach("q_24_5",
    "Recite memorized code in order.",
    "A recital spends time on syntax while skipping the decision that makes the method work.",
    "Ask her to name what is known at each step before asking her to code.",
    `Use e.g. first match of 2 in [7,2,9,2]
state: return first index
trace: i=0 misses; i=1 matches and stops
justify: every earlier index failed; absence may scan all n`,
    ["What did your variable mean immediately before the loop body? What is the smallest case that could break your claim?"],
    "Give one ordinary trace, then change one input property to test the invariant.",
    ["[2,2], target 2 → first index 0","[], target 2 → -1","[7,9], target 2 → -1"],
    "The sample linear search costs O(n) worst-case time and O(1) extra space. Ask for the costs of the problem she chooses.",
    ``, ["q_2_4"]);
  // Advanced mentor references extend a few of the learner walkthroughs.
  problems.q_7_1.invariant = 'The boundary row and column store the original zero flags for each interior line. Preserve their own original flags until the final pass.';
  problems.q_9_3.invariant = 'After each character, matched is the longest target prefix that is a suffix of the scanned text. The prefix table gives the next shorter reusable match.';
  problems.q_10_2.invariant = 'Each distinct character belongs to exactly one bucket. At bucket f, every character of frequency greater than f has already been emitted.';
  problems.q_21_4.invariant = 'Before processing index i, the tree represents exactly the suffix strictly to its right. Subtract the count at or below rank(i) from seen.';
  problems.q_23_1.invariant = 'The stack stores increasing heights. A shorter bar finalizes a height, and an equal bar replaces the old representative with one that inherits its left reach. The top after a pop marks the exclusive left boundary.';
  globalThis.SprintTeachingGuide = { schedule, days, toolkit, problems };
})();
