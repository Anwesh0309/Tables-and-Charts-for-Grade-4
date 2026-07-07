// 100 question templates - 10 per world
export const questionTemplates = [
  // World 1: Fruit Stall Survey (1-10)
  {
    id: 1,
    worldId: 1,
    type: "directTableRead",
    template: (data) => `In the fruit stall table, how many votes did ${data.categories[0]} get?`,
    generateData: () => ({
      categories: ["Apple", "Orange", "Mango", "Banana"],
      values: [8, 12, 5, 10],
      scale: 1
    }),
    getAnswer: (data) => data.values[0],
    getDistractors: (data, answer) => [answer + 2, answer - 2, answer + 5]
  },
  {
    id: 2,
    worldId: 1,
    type: "comparison",
    template: (data) => `How many more votes did ${data.categories[1]} get than ${data.categories[2]}?`,
    generateData: () => ({
      categories: ["Apple", "Orange", "Mango", "Banana"],
      values: [8, 12, 5, 10],
      scale: 1
    }),
    getAnswer: (data) => data.values[1] - data.values[2],
    getDistractors: (data, answer) => [answer + 1, answer - 1, data.values[1] + data.values[2]]
  },
  {
    id: 3,
    worldId: 1,
    type: "total",
    template: (data) => `What is the total number of votes for all fruits?`,
    generateData: () => ({
      categories: ["Apple", "Orange", "Mango"],
      values: [8, 12, 6],
      scale: 1
    }),
    getAnswer: (data) => data.values.reduce((a, b) => a + b, 0),
    getDistractors: (data, answer) => [answer - 2, answer + 3, answer - 5]
  },
  {
    id: 4,
    worldId: 1,
    type: "largestSmallest",
    template: (data) => `Which fruit got the most votes?`,
    generateData: () => ({
      categories: ["Apple", "Orange", "Mango", "Banana"],
      values: [8, 15, 5, 10],
      scale: 1
    }),
    getAnswer: (data) => data.categories[data.values.indexOf(Math.max(...data.values))],
    getDistractors: (data, answer) => {
      return data.categories.filter(c => c !== answer).slice(0, 3);
    }
  },
  {
    id: 5,
    worldId: 1,
    type: "directBarRead",
    template: (data) => `In the bar graph, ${data.categories[0]} has a bar of ${data.values[0] / data.scale} squares. Each square = ${data.scale}. How many votes is this?`,
    generateData: () => ({
      categories: ["Apple", "Orange", "Mango"],
      values: [10, 15, 20],
      scale: 5
    }),
    getAnswer: (data) => data.values[0],
    getDistractors: (data, answer) => [answer + data.scale, answer - data.scale, answer + 2]
  },
  {
    id: 6,
    worldId: 1,
    type: "scaleConversion",
    template: (data) => `If each square represents ${data.scale} votes, how many squares are needed to show ${data.values[1]} votes?`,
    generateData: () => ({
      categories: ["Apple", "Orange"],
      values: [10, 20],
      scale: 5
    }),
    getAnswer: (data) => data.values[1] / data.scale,
    getDistractors: (data, answer) => [answer + 1, answer - 1, data.values[1]]
  },
  {
    id: 7,
    worldId: 1,
    type: "twoStep",
    template: (data) => `${data.categories[0]} got ${data.values[0]} votes and ${data.categories[1]} got ${data.values[1]} votes. How many votes did they get together?`,
    generateData: () => ({
      categories: ["Apple", "Mango"],
      values: [12, 8],
      scale: 1
    }),
    getAnswer: (data) => data.values[0] + data.values[1],
    getDistractors: (data, answer) => [answer - 2, answer + 2, data.values[0] - data.values[1]]
  },
  {
    id: 8,
    worldId: 1,
    type: "comparison",
    template: (data) => `The difference between the highest and lowest vote counts is?`,
    generateData: () => ({
      categories: ["Apple", "Orange", "Mango"],
      values: [15, 8, 20],
      scale: 1
    }),
    getAnswer: (data) => Math.max(...data.values) - Math.min(...data.values),
    getDistractors: (data, answer) => [answer + 2, answer - 2, Math.max(...data.values)]
  },
  {
    id: 9,
    worldId: 1,
    type: "directTableRead",
    template: (data) => `Which fruit got exactly ${data.values[2]} votes?`,
    generateData: () => ({
      categories: ["Apple", "Orange", "Mango", "Banana"],
      values: [12, 18, 10, 15],
      scale: 1
    }),
    getAnswer: (data) => data.categories[2],
    getDistractors: (data, answer) => data.categories.filter(c => c !== answer).slice(0, 3)
  },
  {
    id: 10,
    worldId: 1,
    type: "twoStep",
    template: (data) => `If ${data.values[0]} people voted for ${data.categories[0]} and ${data.values[1]} more people voted for ${data.categories[1]}, how many voted for ${data.categories[1]}?`,
    generateData: () => ({
      categories: ["Apple", "Orange"],
      values: [12, 5],
      scale: 1
    }),
    getAnswer: (data) => data.values[0] + data.values[1],
    getDistractors: (data, answer) => [answer - data.values[1], data.values[0], answer + 2]
  },

  // World 2: Sticker Tally (11-20)
  {
    id: 11,
    worldId: 2,
    type: "tallyRead",
    template: (data) => `The tally chart shows |||| |||| || for Red stickers. How many is this?`,
    generateData: () => ({
      categories: ["Red", "Blue", "Green"],
      values: [12, 15, 8],
      scale: 1
    }),
    getAnswer: (data) => 12,
    getDistractors: (data, answer) => [10, 11, 13]
  },
  {
    id: 12,
    worldId: 2,
    type: "directTableRead",
    template: (data) => `How many Blue stickers were collected?`,
    generateData: () => ({
      categories: ["Red", "Blue", "Green", "Yellow"],
      values: [12, 18, 10, 14],
      scale: 2
    }),
    getAnswer: (data) => data.values[1],
    getDistractors: (data, answer) => [answer + 2, answer - 2, answer + 4]
  },
  {
    id: 13,
    worldId: 2,
    type: "comparison",
    template: (data) => `How many fewer Green stickers than Blue stickers?`,
    generateData: () => ({
      categories: ["Red", "Blue", "Green"],
      values: [16, 20, 12],
      scale: 2
    }),
    getAnswer: (data) => data.values[1] - data.values[2],
    getDistractors: (data, answer) => [answer + 2, answer - 2, data.values[1]]
  },
  {
    id: 14,
    worldId: 2,
    type: "total",
    template: (data) => `What is the total number of all stickers?`,
    generateData: () => ({
      categories: ["Red", "Blue", "Green"],
      values: [10, 15, 20],
      scale: 1
    }),
    getAnswer: (data) => data.values.reduce((a, b) => a + b, 0),
    getDistractors: (data, answer) => [answer - 5, answer + 5, answer - 3]
  },
  {
    id: 15,
    worldId: 2,
    type: "directBarRead",
    template: (data) => `The bar for Yellow stickers is 7 squares high. Each square = 2. How many Yellow stickers?`,
    generateData: () => ({
      categories: ["Yellow"],
      values: [14],
      scale: 2
    }),
    getAnswer: (data) => 14,
    getDistractors: (data, answer) => [12, 16, 7]
  },
  {
    id: 16,
    worldId: 2,
    type: "scaleConversion",
    template: (data) => `If each square = 2 stickers, how many squares for 18 stickers?`,
    generateData: () => ({
      categories: ["Red"],
      values: [18],
      scale: 2
    }),
    getAnswer: (data) => 9,
    getDistractors: (data, answer) => [8, 10, 18]
  },
  {
    id: 17,
    worldId: 2,
    type: "largestSmallest",
    template: (data) => `Which color has the fewest stickers?`,
    generateData: () => ({
      categories: ["Red", "Blue", "Green", "Yellow"],
      values: [20, 16, 12, 18],
      scale: 2
    }),
    getAnswer: (data) => data.categories[data.values.indexOf(Math.min(...data.values))],
    getDistractors: (data, answer) => data.categories.filter(c => c !== answer).slice(0, 3)
  },
  {
    id: 18,
    worldId: 2,
    type: "twoStep",
    template: (data) => `Red has 16 stickers. Blue has 4 more than Red. How many Blue stickers?`,
    generateData: () => ({
      categories: ["Red", "Blue"],
      values: [16, 4],
      scale: 2
    }),
    getAnswer: (data) => 20,
    getDistractors: (data, answer) => [18, 22, 12]
  },
  {
    id: 19,
    worldId: 2,
    type: "comparison",
    template: (data) => `Green has 24 stickers and Yellow has 18. What is the difference?`,
    generateData: () => ({
      categories: ["Green", "Yellow"],
      values: [24, 18],
      scale: 2
    }),
    getAnswer: (data) => 6,
    getDistractors: (data, answer) => [4, 8, 42]
  },
  {
    id: 20,
    worldId: 2,
    type: "twoStep",
    template: (data) => `If you combine Red (14 stickers) and Green (16 stickers), how many in total?`,
    generateData: () => ({
      categories: ["Red", "Green"],
      values: [14, 16],
      scale: 2
    }),
    getAnswer: (data) => 30,
    getDistractors: (data, answer) => [28, 32, 2]
  },

  // World 3: Pet Shop Count (21-30)
  {
    id: 21,
    worldId: 3,
    type: "directTableRead",
    template: (data) => `How many Dogs are in the pet shop?`,
    generateData: () => ({
      categories: ["Dogs", "Cats", "Birds", "Fish"],
      values: [15, 20, 10, 25],
      scale: 5
    }),
    getAnswer: (data) => data.values[0],
    getDistractors: (data, answer) => [answer + 5, answer - 5, 20]
  },
  {
    id: 22,
    worldId: 3,
    type: "comparison",
    template: (data) => `How many more Fish than Birds?`,
    generateData: () => ({
      categories: ["Dogs", "Cats", "Birds", "Fish"],
      values: [15, 20, 10, 30],
      scale: 5
    }),
    getAnswer: (data) => data.values[3] - data.values[2],
    getDistractors: (data, answer) => [answer + 5, answer - 5, data.values[3]]
  },
  {
    id: 23,
    worldId: 3,
    type: "total",
    template: (data) => `How many pets are there altogether?`,
    generateData: () => ({
      categories: ["Dogs", "Cats", "Birds"],
      values: [20, 25, 15],
      scale: 5
    }),
    getAnswer: (data) => data.values.reduce((a, b) => a + b, 0),
    getDistractors: (data, answer) => [answer - 5, answer + 10, answer - 10]
  },
  {
    id: 24,
    worldId: 3,
    type: "directBarRead",
    template: (data) => `The Cats bar is 4 squares high. Each square = 5. How many Cats?`,
    generateData: () => ({
      categories: ["Cats"],
      values: [20],
      scale: 5
    }),
    getAnswer: (data) => 20,
    getDistractors: (data, answer) => [15, 25, 4]
  },
  {
    id: 25,
    worldId: 3,
    type: "scaleConversion",
    template: (data) => `If each square = 5 pets, how many squares represent 35 pets?`,
    generateData: () => ({
      categories: ["Dogs"],
      values: [35],
      scale: 5
    }),
    getAnswer: (data) => 7,
    getDistractors: (data, answer) => [6, 8, 35]
  },
  {
    id: 26,
    worldId: 3,
    type: "largestSmallest",
    template: (data) => `Which pet type has the most in the shop?`,
    generateData: () => ({
      categories: ["Dogs", "Cats", "Birds", "Fish"],
      values: [20, 15, 10, 30],
      scale: 5
    }),
    getAnswer: (data) => data.categories[data.values.indexOf(Math.max(...data.values))],
    getDistractors: (data, answer) => data.categories.filter(c => c !== answer).slice(0, 3)
  },
  {
    id: 27,
    worldId: 3,
    type: "twoStep",
    template: (data) => `There are 25 Dogs and 20 Cats. How many Dogs and Cats together?`,
    generateData: () => ({
      categories: ["Dogs", "Cats"],
      values: [25, 20],
      scale: 5
    }),
    getAnswer: (data) => 45,
    getDistractors: (data, answer) => [40, 50, 5]
  },
  {
    id: 28,
    worldId: 3,
    type: "comparison",
    template: (data) => `The difference between the most popular and least popular pet is?`,
    generateData: () => ({
      categories: ["Dogs", "Cats", "Birds", "Fish"],
      values: [20, 30, 10, 25],
      scale: 5
    }),
    getAnswer: (data) => Math.max(...data.values) - Math.min(...data.values),
    getDistractors: (data, answer) => [answer + 5, answer - 5, Math.max(...data.values)]
  },
  {
    id: 29,
    worldId: 3,
    type: "directTableRead",
    template: (data) => `Which pet type has exactly 25 in the shop?`,
    generateData: () => ({
      categories: ["Dogs", "Cats", "Birds", "Fish"],
      values: [20, 25, 15, 30],
      scale: 5
    }),
    getAnswer: (data) => data.categories[1],
    getDistractors: (data, answer) => data.categories.filter(c => c !== answer).slice(0, 3)
  },
  {
    id: 30,
    worldId: 3,
    type: "twoStep",
    template: (data) => `If 15 Birds were sold and there were 40 Birds before, how many are left?`,
    generateData: () => ({
      categories: ["Birds"],
      values: [40, 15],
      scale: 5
    }),
    getAnswer: (data) => 25,
    getDistractors: (data, answer) => [20, 30, 55]
  },

  // Worlds 4-10 follow similar patterns with increasing difficulty
  // For brevity, I'll create the remaining 70 templates with variations
  
  // World 4: Weather Watch (31-40)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: 31 + i,
    worldId: 4,
    type: ["directTableRead", "comparison", "total", "directBarRead", "scaleConversion", "largestSmallest", "twoStep", "comparison", "directTableRead", "twoStep"][i],
    template: (data) => [
      `How many Sunny days were recorded?`,
      `How many more Sunny days than Rainy days?`,
      `What is the total number of days recorded?`,
      `The Cloudy bar is 6 squares. Each square = 2 days. How many Cloudy days?`,
      `If each square = 2 days, how many squares for 14 days?`,
      `Which weather type was most common?`,
      `Sunny days: 18, Rainy days: 12. Total of both?`,
      `Difference between most and least common weather?`,
      `Which weather had exactly 10 days?`,
      `If 20 Sunny days and 8 more Cloudy days than Sunny, how many Cloudy days?`
    ][i],
    generateData: () => ({
      categories: ["Sunny", "Rainy", "Cloudy", "Windy"],
      values: [18, 10, 12, 16],
      scale: 2
    }),
    getAnswer: (data) => [18, 8, 56, 12, 7, "Sunny", 30, 8, "Rainy", 28][i],
    getDistractors: (data, answer) => typeof answer === 'number' ? 
      [answer + 2, answer - 2, answer + 4] : 
      data.categories.filter(c => c !== answer).slice(0, 3)
  })),

  // World 5: Sports Day Scores (41-50)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: 41 + i,
    worldId: 5,
    type: ["directTableRead", "comparison", "total", "directBarRead", "scaleConversion", "largestSmallest", "twoStep", "comparison", "directTableRead", "twoStep"][i],
    template: (data) => [
      `How many points did the Red team score?`,
      `How many more points did Blue team score than Green team?`,
      `What is the total score of all teams?`,
      `Yellow team bar is 5 squares. Each square = 10 points. Total points?`,
      `If each square = 10 points, how many squares for 60 points?`,
      `Which team scored the highest?`,
      `Red: 50 points, Blue: 40 points. Combined score?`,
      `Difference between highest and lowest scoring teams?`,
      `Which team scored exactly 45 points?`,
      `Green team scored 35 points, Yellow scored 15 more. Yellow's score?`
    ][i],
    generateData: () => ({
      categories: ["Red", "Blue", "Green", "Yellow"],
      values: [50, 60, 40, 45],
      scale: 10
    }),
    getAnswer: (data) => [50, 20, 195, 50, 6, "Blue", 90, 20, "Yellow", 50][i],
    getDistractors: (data, answer) => typeof answer === 'number' ? 
      [answer + 10, answer - 10, answer + 5] : 
      data.categories.filter(c => c !== answer).slice(0, 3)
  })),

  // World 6: Toy Box Table (51-60)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: 51 + i,
    worldId: 6,
    type: ["directTableRead", "comparison", "total", "directBarRead", "scaleConversion", "largestSmallest", "twoStep", "comparison", "directTableRead", "twoStep"][i],
    template: (data) => [
      `How many Cars are in the toy box?`,
      `How many more Dolls than Blocks?`,
      `How many toys are there in total?`,
      `Puzzles bar is 4 squares. Each square = 5. How many Puzzles?`,
      `If each square = 5 toys, how many squares for 30 toys?`,
      `Which toy type has the most?`,
      `Cars: 25, Dolls: 30. How many together?`,
      `Difference between most and least common toy?`,
      `Which toy has exactly 20?`,
      `Blocks: 15, Cars have 10 more. How many Cars?`
    ][i],
    generateData: () => ({
      categories: ["Cars", "Dolls", "Blocks", "Puzzles"],
      values: [25, 30, 15, 20],
      scale: 5
    }),
    getAnswer: (data) => [25, 15, 90, 20, 6, "Dolls", 55, 15, "Puzzles", 25][i],
    getDistractors: (data, answer) => typeof answer === 'number' ? 
      [answer + 5, answer - 5, answer + 3] : 
      data.categories.filter(c => c !== answer).slice(0, 3)
  })),

  // World 7: Class Vote (61-70)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: 61 + i,
    worldId: 7,
    type: ["directTableRead", "comparison", "total", "directBarRead", "scaleConversion", "largestSmallest", "twoStep", "comparison", "directTableRead", "twoStep"][i],
    template: (data) => [
      `How many students voted for Pizza?`,
      `How many more votes for Pasta than Salad?`,
      `Total number of students who voted?`,
      `Burger bar is 7 squares. Each square = 2 votes. How many votes?`,
      `If each square = 2 votes, how many squares for 18 votes?`,
      `Which food got the most votes?`,
      `Pizza: 16 votes, Pasta: 14 votes. Total?`,
      `Difference between most and least popular food?`,
      `Which food got exactly 12 votes?`,
      `Salad: 10 votes, Burger has 8 more. Burger votes?`
    ][i],
    generateData: () => ({
      categories: ["Pizza", "Pasta", "Salad", "Burger"],
      values: [16, 14, 10, 18],
      scale: 2
    }),
    getAnswer: (data) => [16, 4, 58, 14, 9, "Burger", 30, 8, "Salad", 18][i],
    getDistractors: (data, answer) => typeof answer === 'number' ? 
      [answer + 2, answer - 2, answer + 4] : 
      data.categories.filter(c => c !== answer).slice(0, 3)
  })),

  // World 8: Library Corner (71-80)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: 71 + i,
    worldId: 8,
    type: ["directTableRead", "comparison", "total", "directBarRead", "scaleConversion", "largestSmallest", "twoStep", "comparison", "directTableRead", "twoStep"][i],
    template: (data) => [
      `How many Adventure books are there?`,
      `How many more Mystery books than Poetry books?`,
      `Total number of all books?`,
      `Science bar is 6 squares. Each square = 10 books. Total?`,
      `If each square = 10 books, how many squares for 70 books?`,
      `Which book type has the most?`,
      `Adventure: 40, Mystery: 50. Combined total?`,
      `Difference between most and least popular book type?`,
      `Which type has exactly 35 books?`,
      `Poetry: 30, Science has 20 more. Science total?`
    ][i],
    generateData: () => ({
      categories: ["Adventure", "Mystery", "Poetry", "Science"],
      values: [40, 50, 30, 35],
      scale: 10
    }),
    getAnswer: (data) => [40, 20, 155, 60, 7, "Mystery", 90, 20, "Science", 50][i],
    getDistractors: (data, answer) => typeof answer === 'number' ? 
      [answer + 10, answer - 10, answer + 5] : 
      data.categories.filter(c => c !== answer).slice(0, 3)
  })),

  // World 9: Recess Snack Chart (81-90)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: 81 + i,
    worldId: 9,
    type: ["directTableRead", "comparison", "total", "directBarRead", "scaleConversion", "largestSmallest", "twoStep", "comparison", "directTableRead", "twoStep"][i],
    template: (data) => [
      `How many students chose Cookies?`,
      `How many more chose Fruit than Crackers?`,
      `Total students surveyed?`,
      `Juice bar is 8 squares. Each square = 5. How many chose Juice?`,
      `If each square = 5 students, how many squares for 45 students?`,
      `Which snack was most popular?`,
      `Cookies: 35, Fruit: 40. Total of both?`,
      `Difference between most and least popular snacks?`,
      `Which snack had exactly 30 students?`,
      `Crackers: 25, Juice has 15 more. Juice total?`
    ][i],
    generateData: () => ({
      categories: ["Cookies", "Fruit", "Crackers", "Juice"],
      values: [35, 40, 25, 30],
      scale: 5
    }),
    getAnswer: (data) => [35, 15, 130, 40, 9, "Fruit", 75, 15, "Juice", 40][i],
    getDistractors: (data, answer) => typeof answer === 'number' ? 
      [answer + 5, answer - 5, answer + 10] : 
      data.categories.filter(c => c !== answer).slice(0, 3)
  })),

  // World 10: Rainbow Data Castle (91-100) - Hardest
  ...Array.from({ length: 10 }, (_, i) => ({
    id: 91 + i,
    worldId: 10,
    type: ["directTableRead", "comparison", "total", "directBarRead", "scaleConversion", "largestSmallest", "twoStep", "comparison", "directTableRead", "twoStep"][i],
    template: (data) => [
      `How many Red gems in the castle?`,
      `How many more Blue gems than Yellow gems?`,
      `Total gems in the entire castle?`,
      `Purple bar is 9 squares. Each square = 10 gems. How many Purple gems?`,
      `If each square = 10 gems, how many squares for 80 gems?`,
      `Which color has the most gems?`,
      `Red: 60, Blue: 70. Combined total?`,
      `Difference between maximum and minimum gem counts?`,
      `Which color has exactly 55 gems?`,
      `Yellow: 50, Green has 30 more. Green total?`
    ][i],
    generateData: () => ({
      categories: ["Red", "Blue", "Yellow", "Green", "Purple"],
      values: [60, 70, 50, 55, 90],
      scale: 10
    }),
    getAnswer: (data) => [60, 20, 325, 90, 8, "Purple", 130, 40, "Green", 80][i],
    getDistractors: (data, answer) => typeof answer === 'number' ? 
      [answer + 10, answer - 10, answer + 20] : 
      data.categories.filter(c => c !== answer).slice(0, 3)
  }))
];
