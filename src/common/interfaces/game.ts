export type Operator = '+' | '-' | 'x' | '/';

export interface Question {
    id: number;
    num1: number;
    operator: Operator;
    num2: number;
    correctAnswer: number;
    options: number[];
}

export interface Answer {
    questionId: number;
    question: string;
    selectedAnswer: number | null;
    correctAnswer: number;
    isCorrect: boolean;
    timedOut: boolean;
    timeTaken: number;
}

export interface GameState {
    questions: Question[];
    currentQuestionIndex: number;
    answers: Answer[];
    gameStarted: boolean;
    gameEnded: boolean;
    timeRemaining: number;
}

