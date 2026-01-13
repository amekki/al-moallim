"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AlphabetLearningPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] p-4">
      <Card className="w-full max-w-2xl text-center">
        <CardHeader>
          <CardTitle className="text-4xl font-extrabold text-primary-foreground bg-primary p-4 rounded-t-lg">
            تعلم الأبجدية العربية
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <p className="text-xl text-muted-foreground">
            مرحباً يا أبطال! هيا بنا نتعلم حروف اللغة العربية الجميلة.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {['أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'].map((letter) => (
              <Button
                key={letter}
                variant="outline"
                className="text-3xl font-bold p-6 h-auto aspect-square bg-accent hover:bg-accent-foreground text-accent-foreground hover:text-primary-foreground border-2 border-primary shadow-lg transition-all duration-200 ease-in-out transform hover:scale-105"
              >
                {letter}
              </Button>
            ))}
          </div>
          <p className="text-lg text-gray-700 mt-6">
            هذه الصفحة ستكون تفاعلية لتعليم الحروف بالصوت والكتابة.
          </p>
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