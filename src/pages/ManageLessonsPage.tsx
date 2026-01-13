"use client";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, PlusCircle } from "lucide-react";
import LessonCard from "@/components/LessonCard";
import LessonFormDialog from "@/components/LessonFormDialog"; // Import the new dialog component
import { toast } from "sonner";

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
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<Lesson | undefined>(undefined);

  const handleAddLesson = () => {
    setEditingLesson(undefined); // Clear any previous editing data
    setIsFormDialogOpen(true);
  };

  const handleEditLesson = (id: string) => {
    const lessonToEdit = lessons.find((lesson) => lesson.id === id);
    if (lessonToEdit) {
      setEditingLesson(lessonToEdit);
      setIsFormDialogOpen(true);
    }
  };

  const handleDeleteLesson = (id: string) => {
    setLessons(lessons.filter((lesson) => lesson.id !== id));
    toast.success(`تم حذف الدرس رقم: ${id}`);
  };

  const handleSaveLesson = (lessonData: { id?: string; title: string; description: string }) => {
    if (lessonData.id) {
      // Update existing lesson
      setLessons(
        lessons.map((lesson) =>
          lesson.id === lessonData.id
            ? { ...lesson, title: lessonData.title, description: lessonData.description }
            : lesson
        )
      );
      toast.success(`تم تحديث الدرس: ${lessonData.title}`);
    } else {
      // Add new lesson
      const newId = (lessons.length > 0 ? Math.max(...lessons.map(l => parseInt(l.id))) + 1 : 1).toString();
      setLessons([...lessons, { id: newId, ...lessonData }]);
      toast.success(`تم إضافة درس جديد: ${lessonData.title}`);
    }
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

      <LessonFormDialog
        isOpen={isFormDialogOpen}
        onClose={() => setIsFormDialogOpen(false)}
        onSave={handleSaveLesson}
        initialLessonData={editingLesson}
      />
    </div>
  );
};

export default ManageLessonsPage;