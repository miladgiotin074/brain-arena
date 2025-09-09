'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';

interface WebSocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  connectionError: string | null;
  emit: (event: string, data?: any) => void;
  on: (event: string, callback: (data: any) => void) => void;
  off: (event: string, callback?: (data: any) => void) => void;
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined);

interface WebSocketProviderProps {
  children: ReactNode;
  serverUrl?: string;
}

export function WebSocketProvider({ 
  children, 
  serverUrl = process.env.NEXT_PUBLIC_WEBSOCKET_URL || 'ws://localhost:3001' 
}: WebSocketProviderProps) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  useEffect(() => {
    // Initialize socket connection
    const socketInstance = io(serverUrl, {
      transports: ['websocket', 'polling'],
      timeout: 20000,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    // Connection event handlers
    socketInstance.on('connect', () => {
      console.log('WebSocket connected');
      setIsConnected(true);
      setConnectionError(null);
    });

    socketInstance.on('disconnect', (reason) => {
      console.log('WebSocket disconnected:', reason);
      setIsConnected(false);
    });

    socketInstance.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
      setConnectionError(error.message);
      setIsConnected(false);
    });

    socketInstance.on('reconnect', (attemptNumber) => {
      console.log('WebSocket reconnected after', attemptNumber, 'attempts');
      setIsConnected(true);
      setConnectionError(null);
    });

    socketInstance.on('reconnect_error', (error) => {
      console.error('WebSocket reconnection error:', error);
      setConnectionError(error.message);
    });

    setSocket(socketInstance);

    // Cleanup on unmount
    return () => {
      socketInstance.disconnect();
    };
  }, [serverUrl]);

  const emit = (event: string, data?: any) => {
    if (socket && isConnected) {
      socket.emit(event, data);
    } else {
      console.warn('Socket not connected. Cannot emit event:', event);
    }
  };

  const on = (event: string, callback: (data: any) => void) => {
    if (socket) {
      socket.on(event, callback);
    }
  };

  const off = (event: string, callback?: (data: any) => void) => {
    if (socket) {
      if (callback) {
        socket.off(event, callback);
      } else {
        socket.off(event);
      }
    }
  };

  const value: WebSocketContextType = {
    socket,
    isConnected,
    connectionError,
    emit,
    on,
    off,
  };

  return (
    <WebSocketContext.Provider value={value}>
      {children}
    </WebSocketContext.Provider>
  );
}

export function useWebSocket() {
  const context = useContext(WebSocketContext);
  if (context === undefined) {
    throw new Error('useWebSocket must be used within a WebSocketProvider');
  }
  return context;
}

// Custom hook for specific quiz events
export function useQuizEvents() {
  const { on, off, emit } = useWebSocket();

  const joinQuiz = (quizId: string, userId: string) => {
    emit('join_quiz', { quizId, userId });
  };

  const leaveQuiz = (quizId: string, userId: string) => {
    emit('leave_quiz', { quizId, userId });
  };

  const submitAnswer = (quizId: string, questionId: string, answer: string, userId: string) => {
    emit('submit_answer', { quizId, questionId, answer, userId });
  };

  const onQuizStarted = (callback: (data: any) => void) => {
    on('quiz_started', callback);
    return () => off('quiz_started', callback);
  };

  const onQuestionReceived = (callback: (data: any) => void) => {
    on('question_received', callback);
    return () => off('question_received', callback);
  };

  const onAnswerResult = (callback: (data: any) => void) => {
    on('answer_result', callback);
    return () => off('answer_result', callback);
  };

  const onQuizEnded = (callback: (data: any) => void) => {
    on('quiz_ended', callback);
    return () => off('quiz_ended', callback);
  };

  const onLeaderboardUpdate = (callback: (data: any) => void) => {
    on('leaderboard_update', callback);
    return () => off('leaderboard_update', callback);
  };

  return {
    joinQuiz,
    leaveQuiz,
    submitAnswer,
    onQuizStarted,
    onQuestionReceived,
    onAnswerResult,
    onQuizEnded,
    onLeaderboardUpdate,
  };
}