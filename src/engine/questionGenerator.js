import { questionTemplates } from '../data/questionTemplates.js';

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateWorldQuestions(worldId) {
  // Get all templates for this world
  const worldTemplates = questionTemplates.filter(q => q.worldId === worldId);
  
  // Randomly sample 8 out of 10 questions
  const selectedTemplates = shuffle(worldTemplates).slice(0, 8);
  
  // Generate concrete questions from templates
  const questions = selectedTemplates.map(template => {
    const data = template.generateData();
    const questionText = typeof template.template === 'function' 
      ? template.template(data)
      : template.template;
    
    const correctAnswer = template.getAnswer(data);
    const distractors = template.getDistractors(data, correctAnswer);
    
    // Ensure all options are unique
    const allOptions = [correctAnswer, ...distractors].slice(0, 4);
    const uniqueOptions = [...new Set(allOptions)];
    
    // If we don't have 4 unique options, generate more
    while (uniqueOptions.length < 4) {
      const newDistractor = typeof correctAnswer === 'number'
        ? correctAnswer + Math.floor(Math.random() * 10) - 5
        : data.categories[Math.floor(Math.random() * data.categories.length)];
      if (!uniqueOptions.includes(newDistractor) && newDistractor !== correctAnswer) {
        uniqueOptions.push(newDistractor);
      }
    }
    
    const shuffledOptions = shuffle(uniqueOptions.slice(0, 4));
    
    return {
      id: template.id,
      question: questionText,
      options: shuffledOptions,
      correctAnswer: correctAnswer,
      type: template.type,
      data: data
    };
  });
  
  return questions;
}

export function checkAnswer(question, selectedAnswer) {
  // Handle both string and number comparisons
  return String(question.correctAnswer) === String(selectedAnswer);
}
