"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";

interface LessonCardProps {
  lesson: {
    id: string;
    title: string;
    description: string;
  };
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, onEdit, onDelete }) => {
  return (
    <Card className="w-full shadow-md hover:shadow-lg transition-shadow duration-200">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-primary">{lesson.title}</CardTitle>
        <CardDescription className="text-muted-foreground">{lesson.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-end space-x-2">
        <Button variant="outline" size="icon" onClick={() => onEdit(lesson.id)}>
          <Edit className="h-4 w-4" />
        </Button>
        <Button variant="destructive" size="icon" onClick={() => onDelete(lesson.id)}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default LessonCard;