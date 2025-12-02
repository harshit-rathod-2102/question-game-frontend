import { useEffect, useCallback, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useGameStore } from "@/store/game";
import { RouteConstants } from "@/routes/RouteConstants";
import { useGameTimer } from "./hooks/useGameTimer";
import TimerDisplay from "./components/TimerDisplay";
import QuestionCard from "./components/QuestionCard";
import AnswerOptions from "./components/AnswerOptions";
import ProgressBar from "./components/ProgressBar";

function Game() {
  const navigate = useNavigate();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showTimeUp, setShowTimeUp] = useState(false);
  const currentQuestionRef = useRef<number>(0);

  const {
    questions,
    currentQuestionIndex,
    gameStarted,
    gameEnded,
    initGame,
    submitAnswer,
    nextQuestion,
    resetGame,
  } = useGameStore();

  // Keep track of current question to prevent duplicate submissions
  currentQuestionRef.current = currentQuestionIndex;

  const handleTimeUp = useCallback(() => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    setShowTimeUp(true);

    // Submit the timeout answer
    submitAnswer(null, 30, true);

    setTimeout(() => {
      nextQuestion();
      setIsTransitioning(false);
      setShowTimeUp(false);
    }, 1000);
  }, [submitAnswer, nextQuestion, isTransitioning]);

  const { timeRemaining, totalTime } = useGameTimer({
    onTimeUp: handleTimeUp,
    isActive: gameStarted && !gameEnded && !isTransitioning,
  });

  useEffect(() => {
    // Only init if game hasn't started yet
    if (!gameStarted && questions.length === 0) {
      initGame();
    }
  }, [gameStarted, questions.length, initGame]);

  useEffect(() => {
    if (gameEnded) {
      navigate(RouteConstants.GAME.RESULTS);
    }
  }, [gameEnded, navigate]);

  const handleAnswerSelect = useCallback((answer: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    const timeTaken = 30 - timeRemaining;
    submitAnswer(answer, timeTaken, false);

    setTimeout(() => {
      nextQuestion();
      setIsTransitioning(false);
    }, 300);
  }, [timeRemaining, submitAnswer, nextQuestion, isTransitioning]);

  const handleGoHome = () => {
    resetGame();
    navigate(RouteConstants.HOME.ROOT);
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading game...</p>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">MathQuest</h1>
          <button
            onClick={handleGoHome}
            className="text-gray-600 hover:text-gray-900"
          >
            Exit
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          {/* Timer */}
          <div className="mb-8">
            <TimerDisplay timeRemaining={timeRemaining} totalTime={totalTime} />
          </div>

          {/* Question */}
          <div className="mb-8">
            <QuestionCard
              question={currentQuestion}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
            />
          </div>

          {/* Answer Options */}
          <div className="mb-8">
            <AnswerOptions
              key={currentQuestionIndex}
              options={currentQuestion.options}
              onSelect={handleAnswerSelect}
              disabled={isTransitioning}
            />
          </div>

          {/* Progress */}
          <ProgressBar current={currentQuestionIndex} total={questions.length} />
        </div>
      </main>

      {/* Time's up overlay */}
      {showTimeUp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="text-4xl mb-2">⏰</div>
            <h2 className="text-xl font-bold text-red-600">Time's Up!</h2>
          </div>
        </div>
      )}
    </div>
  );
}

export default Game;
