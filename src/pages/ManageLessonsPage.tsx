"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

const ManageLessonsPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] p-4">
      <Card className="w-full max-w-3xl text-center">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">
            إدارة الدروس
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <p className="text-lg text-muted-foreground">
            هنا يمكنك إضافة، تعديل، أو حذف الدروس.
          </p>
          {/* Future lesson management components will go here */}
          <Link to="/admin/dashboard">
            <Button variant="secondary" className="mt-4 text-lg px-6 py-3">
              <ArrowLeft className="h-5 w-5 ml-2" /> العودة للوحة الإدارة
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
};

export default ManageLessonsPage;