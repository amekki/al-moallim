"use client";

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Index = () => {
  return (
    <div className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-4xl font-bold mb-4 text-primary">
            مرحباً بك في تطبيق تعليم العربية!
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <p className="text-xl text-muted-foreground">
            اختر كيف تود البدء:
          </p>
          <div className="flex flex-col space-y-4">
            <Link to="/learn/alphabet">
              <Button className="w-full text-lg py-3 h-auto bg-green-500 hover:bg-green-600 text-white">
                ابدأ التعلم (للأطفال)
              </Button>
            </Link>
            <Link to="/admin/dashboard">
              <Button variant="secondary" className="w-full text-lg py-3 h-auto">
                لوحة الإدارة (للمعلمين/الآباء)
              </Button>
            </Link>
          </div>
          <p className="text-sm text-gray-500 mt-6">
            تطبيق تفاعلي لتعليم اللغة العربية كتابة وصوتاً.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;