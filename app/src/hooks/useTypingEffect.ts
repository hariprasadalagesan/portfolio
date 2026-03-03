import { useState, useEffect, useCallback } from 'react';

interface UseTypingEffectOptions {
  text: string;
  speed?: number;
  delay?: number;
  onComplete?: () => void;
}

export function useTypingEffect({
  text,
  speed = 50,
  delay = 0,
  onComplete,
}: UseTypingEffectOptions) {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const startTyping = useCallback(() => {
    setIsTyping(true);
    setDisplayText('');
    setIsComplete(false);
  }, []);

  const reset = useCallback(() => {
    setDisplayText('');
    setIsTyping(false);
    setIsComplete(false);
  }, []);

  useEffect(() => {
    if (!isTyping) return;

    let currentIndex = 0;
    const timeoutId = setTimeout(() => {
      const intervalId = setInterval(() => {
        if (currentIndex <= text.length) {
          setDisplayText(text.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(intervalId);
          setIsTyping(false);
          setIsComplete(true);
          onComplete?.();
        }
      }, speed);

      return () => clearInterval(intervalId);
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [isTyping, text, speed, delay, onComplete]);

  return { displayText, isTyping, isComplete, startTyping, reset };
}

export function useMultiLineTyping(lines: string[], speed: number = 50, lineDelay: number = 300) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      setIsComplete(true);
      return;
    }

    const currentLine = lines[currentLineIndex];
    let charIndex = 0;

    const intervalId = setInterval(() => {
      if (charIndex <= currentLine.length) {
        setDisplayedLines((prev) => {
          const newLines = [...prev];
          newLines[currentLineIndex] = currentLine.slice(0, charIndex);
          return newLines;
        });
        charIndex++;
      } else {
        clearInterval(intervalId);
        setTimeout(() => {
          setCurrentLineIndex((prev) => prev + 1);
        }, lineDelay);
      }
    }, speed);

    return () => clearInterval(intervalId);
  }, [currentLineIndex, lines, speed, lineDelay]);

  return { displayedLines, isComplete, currentLineIndex };
}
