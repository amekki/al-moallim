"use client";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, PlusCircle, Volume2, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import AudioFileFormDialog from "@/components/AudioFileFormDialog"; // Import the new dialog
import DeleteConfirmationDialog from "@/components/DeleteConfirmationDialog"; // Import delete confirmation

interface AudioFile {
  id: string;
  name: string; // e.g., "أ.mp3"
  associatedLetter: string; // e.g., "أ"
}

const ManageAudioFilesPage: React.FC = () => {
  const [audioFiles, setAudioFiles] = useState<AudioFile[]>([
    { id: "1", name: "أ.mp3", associatedLetter: "أ" },
    { id: "2", name: "ب.mp3", associatedLetter: "ب" },
    { id: "3", name: "ت.mp3", associatedLetter: "ت" },
  ]);
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
  const [editingAudioFile, setEditingAudioFile] = useState<AudioFile | undefined>(undefined);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [audioFileToDeleteId, setAudioFileToDeleteId] = useState<string | undefined>(undefined);

  const handleAddAudioFile = () => {
    setEditingAudioFile(undefined); // Clear any previous editing data
    setIsFormDialogOpen(true);
  };

  const handleEditAudioFile = (id: string) => {
    const fileToEdit = audioFiles.find((file) => file.id === id);
    if (fileToEdit) {
      setEditingAudioFile(fileToEdit);
      setIsFormDialogOpen(true);
    }
  };

  const handleDeleteAudioFile = (id: string) => {
    setAudioFileToDeleteId(id);
    setIsDeleteDialogOpen(true);
  };

  const confirmDeleteAudioFile = () => {
    if (audioFileToDeleteId) {
      setAudioFiles(audioFiles.filter((file) => file.id !== audioFileToDeleteId));
      toast.success(`تم حذف الملف الصوتي رقم: ${audioFileToDeleteId}`);
      setAudioFileToDeleteId(undefined);
      setIsDeleteDialogOpen(false);
    }
  };

  const handleSaveAudioFile = (fileData: { id?: string; name: string; associatedLetter: string }) => {
    if (fileData.id) {
      // Update existing file
      setAudioFiles(
        audioFiles.map((file) =>
          file.id === fileData.id
            ? { ...file, name: fileData.name, associatedLetter: fileData.associatedLetter }
            : file
        )
      );
      toast.success(`تم تحديث الملف الصوتي: ${fileData.name}`);
    } else {
      // Add new file
      const newId = (audioFiles.length > 0 ? Math.max(...audioFiles.map(f => parseInt(f.id))) + 1 : 1).toString();
      setAudioFiles([...audioFiles, { id: newId, ...fileData }]);
      toast.success(`تم إضافة ملف صوتي جديد: ${fileData.name}`);
    }
  };

  const playAudio = (fileName: string) => {
    const audioPath = `/audio/${fileName}`;
    const audio = new Audio(audioPath);
    audio.play().catch(e => toast.error(`خطأ في تشغيل الصوت: ${e.message}`));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] p-4">
      <Card className="w-full max-w-3xl text-center">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">
            إدارة الملفات الصوتية
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <p className="text-lg text-muted-foreground mb-4">
            هنا يمكنك إضافة، تعديل، أو حذف الملفات الصوتية للحروف.
          </p>

          <Button onClick={handleAddAudioFile} className="mb-6 text-lg px-6 py-3">
            <PlusCircle className="h-5 w-5 ml-2" /> إضافة ملف صوتي جديد
          </Button>

          {audioFiles.length === 0 ? (
            <p className="text-muted-foreground text-center text-xl py-8">
              لا توجد ملفات صوتية حالياً. ابدأ بإضافة ملف جديد!
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {audioFiles.map((file) => (
                <Card key={file.id} className="w-full shadow-md hover:shadow-lg transition-shadow duration-200 text-right">
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="icon" onClick={() => playAudio(file.name)}>
                        <Volume2 className="h-5 w-5" />
                      </Button>
                      <div>
                        <p className="text-lg font-semibold text-primary">{file.name}</p>
                        <p className="text-sm text-muted-foreground">الحرف: {file.associatedLetter}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="icon" onClick={() => handleEditAudioFile(file.id)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="destructive" size="icon" onClick={() => handleDeleteAudioFile(file.id)}>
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

      <AudioFileFormDialog
        isOpen={isFormDialogOpen}
        onClose={() => setIsFormDialogOpen(false)}
        onSave={handleSaveAudioFile}
        initialAudioFileData={editingAudioFile}
      />

      <DeleteConfirmationDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={confirmDeleteAudioFile}
        title="تأكيد الحذف"
        description={`هل أنت متأكد من حذف الملف الصوتي "${audioFiles.find(f => f.id === audioFileToDeleteId)?.name}"؟ لا يمكن التراجع عن هذا الإجراء.`}
      />
    </div>
  );
};

export default ManageAudioFilesPage;