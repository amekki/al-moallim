"use client";

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, PlusCircle, Edit, Trash2 } from "lucide-react";
import { useLetters } from "@/context/LetterContext";
import LessonFormDialog from "@/components/LessonFormDialog"; // Reusing for letter form
import DeleteConfirmationDialog from "@/components/DeleteConfirmationDialog"; // Reusing for letter delete

interface LetterFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (letter: { id?: string; value: string }) => void;
  initialLetterData?: { id: string; value: string };
}

// Reusing LessonFormDialog structure for letters
const LetterFormDialog: React.FC<LetterFormDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  initialLetterData,
}) => {
  const [letterValue, setLetterValue] = useState("");

  useEffect(() => {
    if (initialLetterData) {
      setLetterValue(initialLetterData.value);
    } else {
      setLetterValue("");
    }
  }, [initialLetterData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!letterValue.trim()) {
      return;
    }
    onSave({ id: initialLetterData?.id, value: letterValue });
    onClose();
  };

  return (
    <LessonFormDialog
      isOpen={isOpen}
      onClose={onClose}
      onSave={(data) => onSave({ id: data.id, value: data.title })} // Map title to value
      initialLessonData={initialLetterData ? { id: initialLetterData.id, title: initialLetterData.value, description: "" } : undefined}
    >
      <form onSubmit={handleSubmit} className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <label htmlFor="letter" className="text-right">
            الحرف
          </label>
          <input
            id="letter"
            value={letterValue}
            onChange={(e) => setLetterValue(e.target.value)}
            className="col-span-3 text-right border border-input rounded-md p-2"
            dir="rtl"
            maxLength={1} // Ensure only one character
            required
          />
        </div>
        <div className="flex justify-end">
          <Button type="submit">
            {initialLetterData ? "حفظ التعديلات" : "إضافة الحرف"}
          </Button>
        </div>
      </form>
    </LessonFormDialog>
  );
};


const ManageLettersPage: React.FC = () => {
  const { letters, addLetter, updateLetter, deleteLetter } = useLetters();
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
  const [editingLetter, setEditingLetter] = useState<{ id: string; value: string } | undefined>(undefined);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [letterToDeleteId, setLetterToDeleteId] = useState<string | undefined>(undefined);

  const handleAddLetter = () => {
    setEditingLetter(undefined);
    setIsFormDialogOpen(true);
  };

  const handleEditLetter = (id: string) => {
    const letterToEdit = letters.find((letter) => letter.id === id);
    if (letterToEdit) {
      setEditingLetter(letterToEdit);
      setIsFormDialogOpen(true);
    }
  };

  const handleDeleteLetter = (id: string) => {
    setLetterToDeleteId(id);
    setIsDeleteDialogOpen(true);
  };

  const confirmDeleteLetter = () => {
    if (letterToDeleteId) {
      deleteLetter(letterToDeleteId);
      setLetterToDeleteId(undefined);
      setIsDeleteDialogOpen(false);
    }
  };

  const handleSaveLetter = (letterData: { id?: string; value: string }) => {
    if (letterData.id) {
      updateLetter(letterData.id, letterData.value);
    } else {
      addLetter(letterData.value);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] p-4">
      <Card className="w-full max-w-3xl text-center">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">
            إدارة الحروف الأبجدية
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <p className="text-lg text-muted-foreground mb-4">
            هنا يمكنك إضافة، تعديل، أو حذف الحروف الأبجدية التي تظهر في صفحة التعلم.
          </p>

          <Button onClick={handleAddLetter} className="mb-6 text-lg px-6 py-3">
            <PlusCircle className="h-5 w-5 ml-2" /> إضافة حرف جديد
          </Button>

          {letters.length === 0 ? (
            <p className="text-muted-foreground text-center text-xl py-8">
              لا توجد حروف حالياً. ابدأ بإضافة حرف جديد!
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {letters.map((letter) => (
                <Card key={letter.id} className="w-full shadow-md hover:shadow-lg transition-shadow duration-200 text-right">
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <p className="text-3xl font-bold text-primary">{letter.value}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="icon" onClick={() => handleEditLetter(letter.id)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="destructive" size="icon" onClick={() => handleDeleteLetter(letter.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <Link to="/admin/dashboard">
            <Button variant="secondary" className="mt-6 text-lg px-6 py-3">
              <ArrowLeft className="h-5 w-5 ml-2" /> العودة للوحة الإدارة
            </Button>
          </Link>
        </CardContent>
      </Card>

      <LetterFormDialog
        isOpen={isFormDialogOpen}
        onClose={() => setIsFormDialogOpen(false)}
        onSave={handleSaveLetter}
        initialLetterData={editingLetter}
      />

      <DeleteConfirmationDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={confirmDeleteLetter}
        title="تأكيد الحذف"
        description={`هل أنت متأكد من حذف الحرف "${letters.find(l => l.id === letterToDeleteId)?.value}"؟ لا يمكن التراجع عن هذا الإجراء.`}
      />
    </div>
  );
};

export default ManageLettersPage;