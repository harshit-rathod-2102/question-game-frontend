import type { Question } from "@/common/interfaces/game";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
}

const QuestionCard = ({ question, questionNumber, totalQuestions }: QuestionCardProps) => {
  const getOperatorDisplay = (operator: string) => {
    switch (operator) {
      case 'x':
        return '×';
      case '/':
        return '÷';
      default:
        return operator;
    }
  };

  return (
    <div className="text-center">
      <div className="text-sm text-gray-500 mb-4">
        Question {questionNumber} of {totalQuestions}
      </div>

      <div className="flex items-center justify-center gap-4 text-4xl font-bold text-gray-900">
        <span className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center">
          {question.num1}
        </span>
        <span className="text-blue-600">
          {getOperatorDisplay(question.operator)}
        </span>
        <span className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center">
          {question.num2}
        </span>
        <span className="text-gray-400">=</span>
        <span className="w-16 h-16 border-2 border-dashed border-gray-300 rounded flex items-center justify-center text-gray-400">
          ?
        </span>
      </div>
    </div>
  );
};

export default QuestionCard;
