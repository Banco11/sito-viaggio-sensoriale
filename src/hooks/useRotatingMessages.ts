import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook to rotate through a list of messages.
 * 
 * @param messages List of strings to rotate
 * @param activeNodeId Current node ID to trigger reset on change
 * @param interval Duration in milliseconds for each message (default 8000ms)
 * @returns { activeMessage: string, currentIndex: number, nextMessage: () => void }
 */
export function useRotatingMessages(messages: string[], activeNodeId: string, interval = 8000) {
  const [index, setIndex] = useState(0);

  // Reset to first message when section changes
  useEffect(() => {
    setIndex(0);
  }, [activeNodeId]);

  const nextMessage = useCallback(() => {
    setIndex((prev) => (prev + 1) % messages.length);
  }, [messages.length]);

  useEffect(() => {
    if (!messages.length) return;

    const timer = setInterval(() => {
      nextMessage();
    }, interval);

    return () => clearInterval(timer);
  }, [messages.length, nextMessage, interval]);

  return {
    activeMessage: messages[index] || '',
    currentIndex: index,
    nextMessage
  };
}
