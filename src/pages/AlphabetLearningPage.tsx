"use client";

import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Volume2, ChevronLeft, ChevronRight } from "lucide-react";
import WritingCanvas from "@/components/WritingCanvas";
import { toast } from "sonner";
import { useLetters } from "@/context/LetterContext"; // Import useLetters

const AlphabetLearningPage: React.FC = () => {
  const { letters } = useLetters(); // Get letters from context
  const [currentLetterIndex, setCurrentLetterIndex] = useState<number>(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Ensure currentLetterIndex is within bounds if letters array changes
  useEffect(() => {
    if (letters.length > 0 && currentLetterIndex >= letters.length) {
      setCurrentLetterIndex(0);
    }
  }, [letters, currentLetterIndex]);

  const selectedLetter = letters[currentLetterIndex]?.value; // Get the value of the selected letter

  useEffect(() => {
    if (selectedLetter) {
      playLetterSound(selectedLetter);
    }
  }, [selectedLetter]);

  const playLetterSound = (letter: string) => {
    const audioPath = `/audio/${letter}.mp3`;
    if (audioRef.current) {
      audioRef.current.src = audioPath;
      audioRef.current.play().catch(e => {
        console.error("Error playing audio:", e);
        toast.error(`تعذر تشغيل صوت الحرف "${letter}". يرجى التأكد من توفر الملف الصوتي.`);
      });
    }
  };

  const handleLetterClick = (index: number) => {
    setCurrentLetterIndex(index);
  };

  const goToNextLetter = () => {
    setCurrentLetterIndex((prevIndex) => (prevIndex + 1) % letters.length);
  };

  const goToPreviousLetter = () => {
    setCurrentLetterIndex((prevIndex) => (prevIndex - 1 + letters.length) % letters.length);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] p-4">
      <Card className="w-full max-w-3xl text-center">
        <CardHeader>
          <CardTitle className="text-4xl font-extrabold text-primary-foreground bg-primary p-4 rounded-t-lg">
            تعلم الأبجدية العربية
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <p className="text-xl text-muted-foreground">
            مرحباً يا أبطال! هيا بنا نتعلم حروف اللغة العربية الجميلة.
          </p>

          {letters.length === 0 ? (
            <p className="text-muted-foreground text-center text-xl py-8">
              لا توجد حروف متاحة للتعلم حالياً. يرجى إضافة حروف من لوحة الإدارة.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-3">
                {letters.map((letter, index) => (
                  <Button
                    key={letter.id}
                    variant={currentLetterIndex === index ? "default" : "outline"}
                    className={`text-3xl font-bold p-4 h-auto aspect-square transition-all duration-200 ease-in-out transform hover:scale-105
                      ${currentLetterIndex === index ? "bg-primary text-primary-foreground border-primary shadow-lg" : "bg-accent hover:bg-accent-foreground text-accent-foreground hover:text-primary-foreground border-2 border-primary shadow-md"}`}
                    onClick={() => handleLetterClick(index)}
                  >
                    {letter.value}
                  </Button>
                ))}
              </div>

              {selectedLetter && (
                <div className="mt-8 p-6 border-2 border-dashed border-primary-foreground rounded-lg bg-secondary flex flex-col items-center space-y-4">
                  <h2 className="text-6xl font-extrabold text-primary">{selectedLetter}</h2>
                  <div className="flex space-x-4">
                    <Button onClick={() => playLetterSound(selectedLetter)} className="text-lg px-6 py-3">
                      <Volume2 className="h-6 w-6 mr-2" /> استمع
                    </Button>
                  </div>
                  <p className="text-md text-muted-foreground">
                    هنا يمكنك رؤية الحرف بشكل أكبر والاستماع إلى نطقه والتدرب على كتابته.
                  </p>
                  <WritingCanvas letter={selectedLetter} />
                  <div className="flex justify-between w-full mt-4">
                    <Button onClick={goToPreviousLetter} variant="outline" className="text-lg px-6 py-3" disabled={letters.length <= 1}>
                      <ChevronRight className="h-6 w-6 mr-2" /> الحرف السابق
                    </Button>
                    <Button onClick={goToNextLetter} variant="outline" className="text-lg px-6 py-3" disabled={letters.length <= 1}>
                      الحرف التالي <ChevronLeft className="h-6 w-6 ml-2" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}

          <audio ref={audioRef} preload="auto" />

          <Link to="/">
            <Button variant="secondary" className="mt-4 text-lg px-6 py-3">
              العودة للصفحة الرئيسية
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
};

export default AlphabetLearningPage;