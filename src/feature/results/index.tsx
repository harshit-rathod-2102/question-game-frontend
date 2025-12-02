import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGameStore } from "@/store/game";
import { RouteConstants } from "@/routes/RouteConstants";

function Results() {
  const navigate = useNavigate();
  const { answers, resetGame, initGame } = useGameStore();

  const correctCount = answers.filter((a) => a.isCorrect).length;
  const totalQuestions = answers.length;
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  useEffect(() => {
    if (answers.length === 0) {
      navigate(RouteConstants.HOME.ROOT);
    }
  }, [answers.length, navigate]);

  const handlePlayAgain = () => {
    resetGame();
    initGame();
    navigate(RouteConstants.GAME.PLAY);
  };

  const handleGoHome = () => {
    resetGame();
    navigate(RouteConstants.HOME.ROOT);
  };

  const getScoreMessage = () => {
    if (percentage >= 90) return "Outstanding!";
    if (percentage >= 70) return "Great Job!";
    if (percentage >= 50) return "Good Effort!";
    if (percentage >= 30) return "Keep Practicing!";
    return "Don't Give Up!";
  };

  if (answers.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-xl font-bold text-gray-900 text-center">MathQuest</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-6 py-8">
        {/* Score Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{getScoreMessage()}</h2>
          
          <div className="text-5xl font-bold text-blue-600 mb-2">
            {correctCount}/{totalQuestions}
          </div>
          
          <p className="text-gray-600 mb-6">{percentage}% Accuracy</p>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 bg-green-50 rounded">
              <div className="text-2xl font-bold text-green-600">{correctCount}</div>
              <div className="text-xs text-gray-600">Correct</div>
            </div>
            <div className="p-3 bg-red-50 rounded">
              <div className="text-2xl font-bold text-red-600">{totalQuestions - correctCount}</div>
              <div className="text-xs text-gray-600">Wrong</div>
            </div>
            <div className="p-3 bg-orange-50 rounded">
              <div className="text-2xl font-bold text-orange-600">
                {answers.filter((a) => a.timedOut).length}
              </div>
              <div className="text-xs text-gray-600">Timed Out</div>
            </div>
          </div>
        </div>

        {/* Answers Detail */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Question Details</h3>

          <div className="space-y-3">
            {answers.map((answer, index) => (
              <div
                key={answer.questionId}
                className={`flex items-center justify-between p-3 rounded border ${
                  answer.isCorrect
                    ? "bg-green-50 border-green-200"
                    : answer.timedOut
                    ? "bg-orange-50 border-orange-200"
                    : "bg-red-50 border-red-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    answer.isCorrect
                      ? "bg-green-100 text-green-700"
                      : answer.timedOut
                      ? "bg-orange-100 text-orange-700"
                      : "bg-red-100 text-red-700"
                  }`}>
                    {index + 1}
                  </span>

                  <div>
                    <div className="font-medium text-gray-900">
                      {answer.question.replace('x', '×').replace('/', '÷')} = ?
                    </div>
                    <div className="text-sm text-gray-600">
                      {answer.timedOut ? (
                        <span className="text-orange-600">Time expired</span>
                      ) : answer.selectedAnswer !== null ? (
                        <>Your answer: <span className={answer.isCorrect ? "text-green-600" : "text-red-600"}>
                          {Number.isInteger(answer.selectedAnswer) ? answer.selectedAnswer : answer.selectedAnswer.toFixed(2)}
                        </span></>
                      ) : (
                        <span className="text-gray-400">No answer</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-gray-500">Correct Answer</div>
                  <div className="font-bold text-gray-900">
                    {Number.isInteger(answer.correctAnswer) ? answer.correctAnswer : answer.correctAnswer.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handlePlayAgain}
            className="flex-1 py-3 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
          >
            Play Again
          </button>
          <button
            onClick={handleGoHome}
            className="flex-1 py-3 px-4 bg-white text-gray-700 border border-gray-300 rounded hover:bg-gray-50 font-medium"
          >
            Back to Home
          </button>
        </div>
      </main>
    </div>
  );
}

export default Results;
