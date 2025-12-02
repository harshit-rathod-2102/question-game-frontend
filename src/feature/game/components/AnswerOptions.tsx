import { useState, useEffect } from "react";

interface AnswerOptionsProps {
  options: number[];
  onSelect: (answer: number) => void;
  disabled: boolean;
}

const AnswerOptions = ({ options, onSelect, disabled }: AnswerOptionsProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  useEffect(() => {
    setSelectedAnswer(null);
  }, [options]);

  const handleSelect = (answer: number) => {
    if (disabled || selectedAnswer !== null) return;
    setSelectedAnswer(answer);
    setTimeout(() => onSelect(answer), 200);
  };

  const formatAnswer = (answer: number): string => {
    return Number.isInteger(answer) ? answer.toString() : answer.toFixed(2);
  };

  return (
    <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
      {options.map((answer, index) => {
        const isSelected = selectedAnswer === answer;

        return (
          <button
            key={`${answer}-${index}`}
            onClick={() => handleSelect(answer)}
            disabled={disabled || selectedAnswer !== null}
            className={`py-4 px-6 text-xl font-bold rounded border-2 transition-colors ${
              isSelected
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-900 border-gray-200 hover:border-blue-400"
            } ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
          >
            {formatAnswer(answer)}
          </button>
        );
      })}
    </div>
  );
};

export default AnswerOptions;
