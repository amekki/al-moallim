"use client";

import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Volume2, Pencil, ChevronLeft, ChevronRight } from "lucide-react"; // For audio, writing icons, and navigation
import WritingCanvas from "@/components/WritingCanvas"; // Import the new WritingCanvas component

const arabicLetters = [
  'أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'
];

const AlphabetLearningPage: React.FC = () => {
  const [currentLetterIndex, setCurrentLetterIndex] = useState<number>(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const selectedLetter = arabicLetters[currentLetterIndex];

  useEffect(() => {
    if (selectedLetter) {
      playLetterSound(selectedLetter);
    }
  }, [selectedLetter]); // Play sound when selected letter changes

  const playLetterSound = (letter: string) => {
    // NOTE: In a real application, you would fetch the correct audio path from a backend or a predefined map.
    // For now, we are using a placeholder path. Ensure you have audio files like /public/audio/أ.mp3
    const audioPath = `/audio/${letter}.mp3`; // Example: /audio/أ.mp3
    if (audioRef.current) {
      audioRef.current.src = audioPath;
      audioRef.current.play().catch(e => console.error("Error playing audio:", e));
    }
  };

  const handleLetterClick = (index: number) => {
    setCurrentLetterIndex(index);
  };

  const goToNextLetter = () => {
    setCurrentLetterIndex((prevIndex) => (prevIndex + 1) % arabicLetters.length);
  };

  const goToPreviousLetter = () => {
    setCurrentLetterIndex((prevIndex) => (prevIndex - 1 + arabicLetters.length) % arabicLetters.length);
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

          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-3">
            {arabicLetters.map((letter, index) => (
              <Button
                key={letter}
                variant={currentLetterIndex === index ? "default" : "outline"}
                className={`text-3xl font-bold p-4 h-auto aspect-square transition-all duration-200 ease-in-out transform hover:scale-105
                  ${currentLetterIndex === index ? "bg-primary text-primary-foreground border-primary shadow-lg" : "bg-accent hover:bg-accent-foreground text-accent-foreground hover:text-primary-foreground border-2 border-primary shadow-md"}`}
                onClick={() => handleLetterClick(index)}
              >
                {letter}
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
                <Button variant="outline" className="text-lg px-6 py-3">
                  <Pencil className="h-6 w-6 mr-2" /> تدرب على الكتابة
                </Button>
              </div>
              <p className="text-md text-muted-foreground">
                هنا يمكنك رؤية الحرف بشكل أكبر والاستماع إلى نطقه والتدرب على كتابته.
              </p>
              <WritingCanvas letter={selectedLetter} />
              <div className="flex justify-between w-full mt-4">
                <Button onClick={goToPreviousLetter} variant="outline" className="text-lg px-6 py-3">
                  <ChevronRight className="h-6 w-6 mr-2" /> الحرف السابق {/* Corrected icon */}
                </Button>
                <Button onClick={goToNextLetter} variant="outline" className="text-lg px-6 py-3">
                  الحرف التالي <ChevronLeft className="h-6 w-6 ml-2" /> {/* Corrected icon */}
                </Button>
              </div>
            </div>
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