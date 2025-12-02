import { create } from 'zustand';
import type { Question, Answer, Operator } from '@/common/interfaces/game';

interface GameStoreType {
  questions: Question[];
  currentQuestionIndex: number;
  answers: Answer[];
  gameStarted: boolean;
  gameEnded: boolean;
  usedEquations: Set<string>;
  
  initGame: () => void;
  generateQuestions: () => void;
  submitAnswer: (selectedAnswer: number | null, timeTaken: number, timedOut: boolean) => void;
  nextQuestion: () => void;
  endGame: () => void;
  resetGame: () => void;
}

const TOTAL_QUESTIONS = 10;
const operators: Operator[] = ['+', '-', 'x', '/'];

const calculateAnswer = (num1: number, operator: Operator, num2: number): number => {
  switch (operator) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case 'x':
      return num1 * num2;
    case '/':
      return Math.round((num1 / num2) * 100) / 100;
    default:
      return 0;
  }
};

const generateRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const generateOptions = (correctAnswer: number): number[] => {
  const options = new Set<number>([correctAnswer]);
  
  while (options.size < 4) {
    let wrongAnswer: number;
    const variation = generateRandomNumber(1, 5);
    const direction = Math.random() > 0.5 ? 1 : -1;
    
    if (Number.isInteger(correctAnswer)) {
      wrongAnswer = correctAnswer + (variation * direction);
    } else {
      wrongAnswer = Math.round((correctAnswer + (variation * direction * 0.5)) * 100) / 100;
    }
    
    if (wrongAnswer !== correctAnswer) {
      options.add(wrongAnswer);
    }
  }
  
  return Array.from(options).sort(() => Math.random() - 0.5);
};

const createEquationKey = (num1: number, operator: Operator, num2: number): string => {
  return `${num1}${operator}${num2}`;
};

export const useGameStore = create<GameStoreType>((set, get) => ({
  questions: [],
  currentQuestionIndex: 0,
  answers: [],
  gameStarted: false,
  gameEnded: false,
  usedEquations: new Set<string>(),

  initGame: () => {
    set({
      questions: [],
      currentQuestionIndex: 0,
      answers: [],
      gameStarted: true,
      gameEnded: false,
      usedEquations: new Set<string>(),
    });
    get().generateQuestions();
  },

  generateQuestions: () => {
    const questions: Question[] = [];
    const usedEquations = new Set<string>();

    while (questions.length < TOTAL_QUESTIONS) {
      const num1 = generateRandomNumber(0, 9);
      const operator = operators[generateRandomNumber(0, 3)];
      let num2 = generateRandomNumber(0, 9);

      // Avoid division by zero
      if (operator === '/' && num2 === 0) {
        num2 = generateRandomNumber(1, 9);
      }

      const equationKey = createEquationKey(num1, operator, num2);
      
      if (!usedEquations.has(equationKey)) {
        usedEquations.add(equationKey);
        const correctAnswer = calculateAnswer(num1, operator, num2);
        const options = generateOptions(correctAnswer);

        questions.push({
          id: questions.length + 1,
          num1,
          operator,
          num2,
          correctAnswer,
          options,
        });
      }
    }

    set({ questions, usedEquations });
  },

  submitAnswer: (selectedAnswer: number | null, timeTaken: number, timedOut: boolean) => {
    const { questions, currentQuestionIndex, answers } = get();
    const currentQuestion = questions[currentQuestionIndex];

    const answer: Answer = {
      questionId: currentQuestion.id,
      question: `${currentQuestion.num1} ${currentQuestion.operator} ${currentQuestion.num2}`,
      selectedAnswer,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect: selectedAnswer === currentQuestion.correctAnswer,
      timedOut,
      timeTaken,
    };

    set({ answers: [...answers, answer] });
  },

  nextQuestion: () => {
    const { currentQuestionIndex, questions } = get();
    
    if (currentQuestionIndex < questions.length - 1) {
      set({ currentQuestionIndex: currentQuestionIndex + 1 });
    } else {
      get().endGame();
    }
  },

  endGame: () => {
    set({ gameEnded: true, gameStarted: false });
  },

  resetGame: () => {
    set({
      questions: [],
      currentQuestionIndex: 0,
      answers: [],
      gameStarted: false,
      gameEnded: false,
      usedEquations: new Set<string>(),
    });
  },
}));

