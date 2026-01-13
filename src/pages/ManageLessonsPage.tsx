"use client";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, PlusCircle } from "lucide-react";
import LessonCard from "@/components/LessonCard"; // Import the new LessonCard component
import { toast } from "sonner"; // Using sonner for toasts

interface Lesson {
  id: string;
  title: string;
  description: string;
}

const ManageLessonsPage: React.FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>([
    { id: "1", title: "الدرس الأول: الحروف الأبجدية", description: "تعلم الحروف العربية من الألف إلى الياء." },
    { id: "2", title: "الدرس الثاني: الحركات القصيرة", description: "الفتحة، الضمة، الكسرة." },
    { id: "3", title: "الدرس الثالث: الحركات الطويلة", description: "الألف، الواو، الياء." },
  ]);

  const handleAddLesson = () => {
    // In a real application, this would open a form to add a new lesson
    toast.info("وظيفة إضافة درس جديد ستتوفر قريباً!");
    console.log("Add new lesson clicked");
  };

  const handleEditLesson = (id: string) => {
    // In a real application, this would navigate to an edit form or open a modal
    toast.info(`تعديل الدرس رقم: ${id} - هذه الوظيفة قيد التطوير.`);
    console.log("Edit lesson:", id);
  };

  const handleDeleteLesson = (id: string) => {
    // In a real application, this would show a confirmation dialog and then delete the lesson
    setLessons(lessons.filter(lesson => lesson.id !== id));
    toast.success(`تم حذف الدرس رقم: ${id}`);
    console.log("Delete lesson:", id);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] p-4">
      <Card className="w-full max-w-3xl text-center">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">
            إدارة الدروس
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <p className="text-lg text-muted-foreground mb-4">
            هنا يمكنك إضافة، تعديل، أو حذف الدروس.
          </p>

          <Button onClick={handleAddLesson} className="mb-6 text-lg px-6 py-3">
            <PlusCircle className="h-5 w-5 ml-2" /> إضافة درس جديد
          </Button>

          <div className="grid grid-cols-1 gap-4">
            {lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                onEdit={handleEditLesson}
                onDelete={handleDeleteLesson}
              />
            ))}
          </div>

          <Link to="/admin/dashboard">
            <Button variant="secondary" className="mt-6 text-lg px-6 py-3">
              <ArrowLeft className="h-5 w-5 ml-2" /> العودة للوحة الإدارة
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
};

export default ManageLessonsPage;