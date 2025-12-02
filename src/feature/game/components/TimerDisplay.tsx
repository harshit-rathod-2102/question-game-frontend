interface TimerDisplayProps {
  timeRemaining: number;
  totalTime: number;
}

const TimerDisplay = ({ timeRemaining, totalTime }: TimerDisplayProps) => {
  const isLow = timeRemaining <= 10;
  const isCritical = timeRemaining <= 5;

  const getColor = () => {
    if (isCritical) return "text-red-600";
    if (isLow) return "text-orange-500";
    return "text-gray-900";
  };

  return (
    <div className="text-center">
      <div className={`text-4xl font-bold ${getColor()}`}>
        {timeRemaining}
      </div>
      <div className="text-sm text-gray-500">seconds</div>
    </div>
  );
};

export default TimerDisplay;
