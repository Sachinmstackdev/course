'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'deutschflow_vault_deadline_2am';

function getNext2AM(): number {
  const now = new Date();
  const target = new Date(now);
  target.setHours(2, 0, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 1);
  }
  return target.getTime();
}

export interface TimeLeft {
  days: number;
  hours: number;
  totalHours: number;
  minutes: number;
  seconds: number;
}

interface CourseContextValue {
  timeLeft: TimeLeft;
  resetTimer: () => void;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const CourseContext = createContext<CourseContextValue | null>(null);

function computeTimeLeft(deadline: number): TimeLeft {
  const remaining = Math.max(0, deadline - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    totalHours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export const pad2 = (n: number) => String(Math.max(0, n)).padStart(2, '0');

export function CourseProvider({ children }: { children: React.ReactNode }) {
  const [deadline, setDeadline] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 6,
    totalHours: 6,
    minutes: 59,
    seconds: 59,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? Number(saved) : NaN;
    const initial =
      Number.isFinite(parsed) && parsed > Date.now() ? parsed : getNext2AM();

    localStorage.setItem(STORAGE_KEY, String(initial));
    setDeadline(initial);
    setTimeLeft(computeTimeLeft(initial));
  }, []);

  useEffect(() => {
    if (!deadline) return;
    const id = setInterval(() => {
      setTimeLeft(computeTimeLeft(deadline));
    }, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  const resetTimer = () => {
    const next = getNext2AM();
    localStorage.setItem(STORAGE_KEY, String(next));
    setDeadline(next);
    setTimeLeft(computeTimeLeft(next));
  };

  return (
    <CourseContext.Provider
      value={{
        timeLeft,
        resetTimer,
        isModalOpen,
        openModal: () => setIsModalOpen(true),
        closeModal: () => setIsModalOpen(false),
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourse() {
  const ctx = useContext(CourseContext);
  if (!ctx) {
    throw new Error('useCourse must be used inside CourseProvider');
  }
  return ctx;
}
