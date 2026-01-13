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

interface LetterFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (letter: { id?: string; value: string }) => void;
  initialLetterData?: { id: string; value: string };
}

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
      // Optionally show a toast error here
      return;
    }
    onSave({ id: initialLetterData?.id, value: letterValue });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-right">
            {initialLetterData ? "تعديل الحرف" : "إضافة حرف جديد"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="letter" className="text-right">
              الحرف
            </Label>
            <Input
              id="letter"
              value={letterValue}
              onChange={(e) => setLetterValue(e.target.value)}
              className="col-span-3 text-right"
              dir="rtl"
              maxLength={1} // Ensure only one character
              required
            />
          </div>
          <DialogFooter>
            <Button type="submit">
              {initialLetterData ? "حفظ التعديلات" : "إضافة الحرف"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LetterFormDialog;