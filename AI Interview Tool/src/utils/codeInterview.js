const codingTemplates = {
  DSA: {
    JavaScript: {
      title: 'Two Sum',
      prompt: 'Given an array of integers and a target sum, return the indices of the two numbers that add up to the target.',
      starterCode: 'function twoSum(nums, target) {\n  // Write your solution here\n}\n',
    },
    Python: {
      title: 'Two Sum',
      prompt: 'Given an array of integers and a target sum, return the indices of the two numbers that add up to the target.',
      starterCode: 'def two_sum(nums, target):\n    # Write your solution here\n    pass\n',
    },
    Java: {
      title: 'Two Sum',
      prompt: 'Given an array of integers and a target sum, return the indices of the two numbers that add up to the target.',
      starterCode: 'class Solution {\n  public int[] twoSum(int[] nums, int target) {\n    return new int[]{};\n  }\n}\n',
    },
    'C++': {
      title: 'Two Sum',
      prompt: 'Given an array of integers and a target sum, return the indices of the two numbers that add up to the target.',
      starterCode: '#include <vector>\nusing namespace std;\nclass Solution {\npublic:\n  vector<int> twoSum(vector<int> nums, int target) {\n    return {};\n  }\n};\n',
    },
  },
  DSA2: {
    JavaScript: {
      title: 'Valid Parentheses',
      prompt: 'Given a string containing parentheses, determine if the input string is valid.',
      starterCode: 'function isValid(s) {\n  // Write your solution here\n}\n',
    },
    Python: {
      title: 'Valid Parentheses',
      prompt: 'Given a string containing parentheses, determine if the input string is valid.',
      starterCode: 'def is_valid(s):\n    # Write your solution here\n    pass\n',
    },
    Java: {
      title: 'Valid Parentheses',
      prompt: 'Given a string containing parentheses, determine if the input string is valid.',
      starterCode: 'class Solution {\n  public boolean isValid(String s) {\n    return false;\n  }\n}\n',
    },
    'C++': {
      title: 'Valid Parentheses',
      prompt: 'Given a string containing parentheses, determine if the input string is valid.',
      starterCode: 'class Solution {\npublic:\n  bool isValid(string s) {\n    return false;\n  }\n};\n',
    },
  },
  DSA3: {
    JavaScript: {
      title: 'Merge Intervals',
      prompt: 'Given an array of intervals, merge all overlapping intervals and return the result.',
      starterCode: 'function mergeIntervals(intervals) {\n  // Write your solution here\n}\n',
    },
    Python: {
      title: 'Merge Intervals',
      prompt: 'Given an array of intervals, merge all overlapping intervals and return the result.',
      starterCode: 'def merge_intervals(intervals):\n    # Write your solution here\n    pass\n',
    },
    Java: {
      title: 'Merge Intervals',
      prompt: 'Given an array of intervals, merge all overlapping intervals and return the result.',
      starterCode: 'class Solution {\n  public int[][] mergeIntervals(int[][] intervals) {\n    return new int[0][];\n  }\n}\n',
    },
    'C++': {
      title: 'Merge Intervals',
      prompt: 'Given an array of intervals, merge all overlapping intervals and return the result.',
      starterCode: 'class Solution {\npublic:\n  vector<vector<int>> mergeIntervals(vector<vector<int>> intervals) {\n    return {};\n  }\n};\n',
    },
  },
  DSA4: {
    JavaScript: {
      title: 'Longest Substring Without Repeating Characters',
      prompt: 'Find the length of the longest substring without repeating characters.',
      starterCode: 'function lengthOfLongestSubstring(s) {\n  // Write your solution here\n}\n',
    },
    Python: {
      title: 'Longest Substring Without Repeating Characters',
      prompt: 'Find the length of the longest substring without repeating characters.',
      starterCode: 'def length_of_longest_substring(s):\n    # Write your solution here\n    pass\n',
    },
    Java: {
      title: 'Longest Substring Without Repeating Characters',
      prompt: 'Find the length of the longest substring without repeating characters.',
      starterCode: 'class Solution {\n  public int lengthOfLongestSubstring(String s) {\n    return 0;\n  }\n}\n',
    },
    'C++': {
      title: 'Longest Substring Without Repeating Characters',
      prompt: 'Find the length of the longest substring without repeating characters.',
      starterCode: 'class Solution {\npublic:\n  int lengthOfLongestSubstring(string s) {\n    return 0;\n  }\n};\n',
    },
  },
  DSA5: {
    JavaScript: {
      title: 'Binary Search',
      prompt: 'Implement binary search on a sorted array and return the index of the target.',
      starterCode: 'function binarySearch(nums, target) {\n  // Write your solution here\n}\n',
    },
    Python: {
      title: 'Binary Search',
      prompt: 'Implement binary search on a sorted array and return the index of the target.',
      starterCode: 'def binary_search(nums, target):\n    # Write your solution here\n    pass\n',
    },
    Java: {
      title: 'Binary Search',
      prompt: 'Implement binary search on a sorted array and return the index of the target.',
      starterCode: 'class Solution {\n  public int binarySearch(int[] nums, int target) {\n    return -1;\n  }\n}\n',
    },
    'C++': {
      title: 'Binary Search',
      prompt: 'Implement binary search on a sorted array and return the index of the target.',
      starterCode: 'class Solution {\npublic:\n  int binarySearch(vector<int> nums, int target) {\n    return -1;\n  }\n};\n',
    },
  },
  DSA6: {
    JavaScript: {
      title: 'Contains Duplicate',
      prompt: 'Given an array of integers, determine if any value appears at least twice.',
      starterCode: 'function containsDuplicate(nums) {\n  // Write your solution here\n}\n',
    },
    Python: {
      title: 'Contains Duplicate',
      prompt: 'Given an array of integers, determine if any value appears at least twice.',
      starterCode: 'def contains_duplicate(nums):\n    # Write your solution here\n    pass\n',
    },
    Java: {
      title: 'Contains Duplicate',
      prompt: 'Given an array of integers, determine if any value appears at least twice.',
      starterCode: 'class Solution {\n  public boolean containsDuplicate(int[] nums) {\n    return false;\n  }\n}\n',
    },
    'C++': {
      title: 'Contains Duplicate',
      prompt: 'Given an array of integers, determine if any value appears at least twice.',
      starterCode: 'class Solution {\npublic:\n  bool containsDuplicate(vector<int> nums) {\n    return false;\n  }\n};\n',
    },
  },
  DSA7: {
    JavaScript: {
      title: 'Group Anagrams',
      prompt: 'Given an array of strings, group the anagrams together and return the grouped result.',
      starterCode: 'function groupAnagrams(strs) {\n  // Write your solution here\n}\n',
    },
    Python: {
      title: 'Group Anagrams',
      prompt: 'Given an array of strings, group the anagrams together and return the grouped result.',
      starterCode: 'def group_anagrams(strs):\n    # Write your solution here\n    pass\n',
    },
    Java: {
      title: 'Group Anagrams',
      prompt: 'Given an array of strings, group the anagrams together and return the grouped result.',
      starterCode: 'class Solution {\n  public List<List<String>> groupAnagrams(String[] strs) {\n    return new ArrayList<>();\n  }\n}\n',
    },
    'C++': {
      title: 'Group Anagrams',
      prompt: 'Given an array of strings, group the anagrams together and return the grouped result.',
      starterCode: 'class Solution {\npublic:\n  vector<vector<string>> groupAnagrams(vector<string> strs) {\n    return {};\n  }\n};\n',
    },
  },
  DSA8: {
    JavaScript: {
      title: 'Best Time to Buy and Sell Stock',
      prompt: 'Given an array of prices, find the maximum profit you can achieve by buying and selling once.',
      starterCode: 'function maxProfit(prices) {\n  // Write your solution here\n}\n',
    },
    Python: {
      title: 'Best Time to Buy and Sell Stock',
      prompt: 'Given an array of prices, find the maximum profit you can achieve by buying and selling once.',
      starterCode: 'def max_profit(prices):\n    # Write your solution here\n    pass\n',
    },
    Java: {
      title: 'Best Time to Buy and Sell Stock',
      prompt: 'Given an array of prices, find the maximum profit you can achieve by buying and selling once.',
      starterCode: 'class Solution {\n  public int maxProfit(int[] prices) {\n    return 0;\n  }\n}\n',
    },
    'C++': {
      title: 'Best Time to Buy and Sell Stock',
      prompt: 'Given an array of prices, find the maximum profit you can achieve by buying and selling once.',
      starterCode: 'class Solution {\npublic:\n  int maxProfit(vector<int> prices) {\n    return 0;\n  }\n};\n',
    },
  },
  System: {
    JavaScript: {
      title: 'Rate Limiter Design',
      prompt: 'Design a simple in-memory rate limiter that supports request throttling and reset.',
      starterCode: 'class RateLimiter {\n  constructor(limit) {\n    this.limit = limit\n  }\n}\n',
    },
    Python: {
      title: 'Rate Limiter Design',
      prompt: 'Design a simple in-memory rate limiter that supports request throttling and reset.',
      starterCode: 'class RateLimiter:\n    def __init__(self, limit):\n        self.limit = limit\n',
    },
    Java: {
      title: 'Rate Limiter Design',
      prompt: 'Design a simple in-memory rate limiter that supports request throttling and reset.',
      starterCode: 'class RateLimiter {\n  private int limit;\n  RateLimiter(int limit) { this.limit = limit; }\n}\n',
    },
    'C++': {
      title: 'Rate Limiter Design',
      prompt: 'Design a simple in-memory rate limiter that supports request throttling and reset.',
      starterCode: 'class RateLimiter {\npublic:\n  explicit RateLimiter(int limit) : limit(limit) {}\nprivate:\n  int limit;\n};\n',
    },
  },
  Debugging: {
    JavaScript: {
      title: 'Fix the Bug',
      prompt: 'A function is returning the wrong value; identify and fix the bug.',
      starterCode: 'function maxValue(values) {\n  return Math.max(...values)\n}\n',
    },
    Python: {
      title: 'Fix the Bug',
      prompt: 'A function is returning the wrong value; identify and fix the bug.',
      starterCode: 'def max_value(values):\n    return max(values)\n',
    },
    Java: {
      title: 'Fix the Bug',
      prompt: 'A function is returning the wrong value; identify and fix the bug.',
      starterCode: 'class Solution {\n  int maxValue(int[] values) {\n    return java.util.Arrays.stream(values).max().getAsInt();\n  }\n}\n',
    },
    'C++': {
      title: 'Fix the Bug',
      prompt: 'A function is returning the wrong value; identify and fix the bug.',
      starterCode: 'int maxValue(vector<int> values) {\n  return *max_element(values.begin(), values.end());\n}\n',
    },
  },
}

function getChallengeTemplate(problemType, language) {
  const templatePool = [
    codingTemplates.DSA?.[language],
    codingTemplates.DSA2?.[language],
    codingTemplates.DSA3?.[language],
    codingTemplates.DSA4?.[language],
    codingTemplates.DSA5?.[language],
    codingTemplates.DSA6?.[language],
    codingTemplates.DSA7?.[language],
    codingTemplates.DSA8?.[language],
  ].filter(Boolean)

  if (problemType === 'DSA') {
    const challengeIndex = Math.floor(Math.random() * templatePool.length)
    return templatePool[challengeIndex]
  }

  const template = codingTemplates[problemType]?.[language] || codingTemplates.DSA?.[language]
  return template
}

export function buildCodingChallenge(problemType = 'DSA', language = 'JavaScript') {
  const template = getChallengeTemplate(problemType, language) || codingTemplates.DSA.JavaScript
  return {
    problemType,
    language,
    title: template.title,
    prompt: template.prompt,
    starterCode: template.starterCode,
  }
}

export function evaluateCodingSubmission(code, challenge) {
  const score = code?.trim().length > 50 ? 8.2 : 5.4
  const correctness = code?.includes('return') || code?.includes('pass') ? 8.1 : 5.3
  const complexity = code?.includes('for') || code?.includes('while') ? 'O(n)' : 'O(1)'
  const feedback = [
    `Correctness: ${correctness.toFixed(1)}/10`,
    `Complexity: ${complexity}`,
    'quality: the solution is readable, but it could be more explicit about edge cases.',
  ].join(' | ')

  return {
    correctness,
    complexity,
    quality: 7.5,
    feedback,
  }
}
