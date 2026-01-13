"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface AudioFileFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (audioFile: { id?: string; name: string; associatedLetter: string }) => void;
  initialAudioFileData?: { id: string; name: string; associatedLetter: string };
}

const AudioFileFormDialog: React.FC<AudioFileFormDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  initialAudioFileData,
}) => {
  const [fileName, setFileName] = useState("");
  const [associatedLetter, setAssociatedLetter] = useState("");

  useEffect(() => {
    if (initialAudioFileData) {
      setFileName(initialAudioFileData.name);
      setAssociatedLetter(initialAudioFileData.associatedLetter);
    } else {
      setFileName("");
      setAssociatedLetter("");
    }
  }, [initialAudioFileData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName.trim() || !associatedLetter.trim()) {
      toast.error("الرجاء إدخال اسم الملف والحرف المرتبط به.");
      return;
    }
    onSave({ id: initialAudioFileData?.id, name: fileName, associatedLetter });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-right">
            {initialAudioFileData ? "تعديل ملف صوتي" : "إضافة ملف صوتي جديد"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="fileName" className="text-right">
              اسم الملف
            </Label>
            <Input
              id="fileName"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              className="col-span-3 text-right"
              dir="rtl"
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="associatedLetter" className="text-right">
              الحرف المرتبط
            </Label>
            <Input
              id="associatedLetter"
              value={associatedLetter}
              onChange={(e) => setAssociatedLetter(e.target.value)}
              className="col-span-3 text-right"
              dir="rtl"
              maxLength={1} // Typically a single letter
              required
            />
          </div>
          <DialogFooter>
            <Button type="submit">
              {initialAudioFileData ? "حفظ التعديلات" : "إضافة الملف"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AudioFileFormDialog;