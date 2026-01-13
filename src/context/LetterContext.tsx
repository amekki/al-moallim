"use client";

import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { toast } from 'sonner';

interface Letter {
  id: string;
  value: string; // The Arabic letter itself, e.g., "أ"
}

interface LetterContextType {
  letters: Letter[];
  addLetter: (value: string) => void;
  updateLetter: (id: string, newValue: string) => void;
  deleteLetter: (id: string) => void;
}

const LetterContext = createContext<LetterContextType | undefined>(undefined);

const initialLetters: Letter[] = [
  { id: "1", value: "أ" }, { id: "2", value: "ب" }, { id: "3", value: "ت" },
  { id: "4", value: "ث" }, { id: "5", value: "ج" }, { id: "6", value: "ح" },
  { id: "7", value: "خ" }, { id: "8", value: "د" }, { id: "9", value: "ذ" },
  { id: "10", value: "ر" }, { id: "11", value: "ز" }, { id: "12", value: "س" },
  { id: "13", value: "ش" }, { id: "14", value: "ص" }, { id: "15", value: "ض" },
  { id: "16", value: "ط" }, { id: "17", value: "ظ" }, { id: "18", value: "ع" },
  { id: "19", value: "غ" }, { id: "20", value: "ف" }, { id: "21", value: "ق" },
  { id: "22", value: "ك" }, { id: "23", value: "ل" }, { id: "24", value: "م" },
  { id: "25", value: "ن" }, { id: "26", value: "ه" }, { id: "27", value: "و" },
  { id: "28", value: "ي" }
];

export const LetterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [letters, setLetters] = useState<Letter[]>(initialLetters);

  const addLetter = useCallback((value: string) => {
    if (letters.some(l => l.value === value)) {
      toast.error(`الحرف "${value}" موجود بالفعل.`);
      return;
    }
    const newId = (letters.length > 0 ? Math.max(...letters.map(l => parseInt(l.id))) + 1 : 1).toString();
    setLetters((prevLetters) => [...prevLetters, { id: newId, value }]);
    toast.success(`تم إضافة الحرف "${value}" بنجاح.`);
  }, [letters]);

  const updateLetter = useCallback((id: string, newValue: string) => {
    if (letters.some(l => l.value === newValue && l.id !== id)) {
      toast.error(`الحرف "${newValue}" موجود بالفعل.`);
      return;
    }
    setLetters((prevLetters) =>
      prevLetters.map((letter) => (letter.id === id ? { ...letter, value: newValue } : letter))
    );
    toast.success(`تم تحديث الحرف بنجاح.`);
  }, [letters]);

  const deleteLetter = useCallback((id: string) => {
    setLetters((prevLetters) => prevLetters.filter((letter) => letter.id !== id));
    toast.success(`تم حذف الحرف بنجاح.`);
  }, []);

  return (
    <LetterContext.Provider value={{ letters, addLetter, updateLetter, deleteLetter }}>
      {children}
    </LetterContext.Provider>
  );
};

export const useLetters = () => {
  const context = useContext(LetterContext);
  if (context === undefined) {
    throw new Error('useLetters must be used within a LetterProvider');
  }
  return context;
};