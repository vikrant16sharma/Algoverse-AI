const problems = [

  {
  id: 1,

  title: "Two Sum",

  difficulty: "Easy",

  topic: "Arrays",

  description: "...",

  example: "...",

  constraints: "...",

  testCases: [
    {
      input: "5 7",
      expectedOutput: "12"
    },

    {
      input: "10 20",
      expectedOutput: "30"
    }
  ]
},

  {
    id: 2,
    title: "Binary Search",
    difficulty: "Medium",
    topic: "Searching",

    description:
      "Given a sorted array and target, return the index if target exists.",

    example:
      "Input: nums = [-1,0,3,5,9,12], target = 9\nOutput: 4",

    constraints:
      "Array is sorted in ascending order."
  },

  {
    id: 3,
    title: "Trapping Rain Water",
    difficulty: "Hard",
    topic: "Stack",

    description:
      "Given n non-negative integers representing elevation map, compute trapped rain water.",

    example:
      "Input: height = [0,1,0,2,1,0,1,3]\nOutput: 6",

    constraints:
      "1 <= n <= 2 * 10^4"
  }

];

export default problems;