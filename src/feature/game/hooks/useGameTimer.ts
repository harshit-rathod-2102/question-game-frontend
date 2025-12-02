import { useState, useEffect, useCallback, useRef } from 'react';

const QUESTION_TIME = 30;

interface UseGameTimerProps {
  onTimeUp: () => void;
  isActive: boolean;
}

export const useGameTimer = ({ onTimeUp, isActive }: UseGameTimerProps) => {
  const [timeRemaining, setTimeRemaining] = useState(QUESTION_TIME);
  const startTimeRef = useRef<number>(Date.now());
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const onTimeUpRef = useRef(onTimeUp);
  const hasCalledTimeUp = useRef(false);

  // Keep the callback ref updated
  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  const resetTimer = useCallback(() => {
    setTimeRemaining(QUESTION_TIME);
    startTimeRef.current = Date.now();
    hasCalledTimeUp.current = false;
  }, []);

  const getElapsedTime = useCallback(() => {
    return Math.floor((Date.now() - startTimeRef.current) / 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isActive) {
      stopTimer();
      return;
    }

    // Reset the flag when timer becomes active
    hasCalledTimeUp.current = false;
    resetTimer();
    
    intervalRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          stopTimer();
          // Only call onTimeUp once
          if (!hasCalledTimeUp.current) {
            hasCalledTimeUp.current = true;
            // Use setTimeout to avoid calling during render
            setTimeout(() => {
              onTimeUpRef.current();
            }, 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      stopTimer();
    };
  }, [isActive, resetTimer, stopTimer]);

  return {
    timeRemaining,
    resetTimer,
    getElapsedTime,
    stopTimer,
    totalTime: QUESTION_TIME,
  };
};
