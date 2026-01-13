"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Volume2, BookOpen } from "lucide-react"; // Add BookOpen icon for letter management

const AdminDashboardPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] p-4">
      <Card className="w-full max-w-3xl text-center">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">
            لوحة إدارة المحتوى
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <p className="text-lg text-muted-foreground">
            مرحباً بك في لوحة التحكم. هنا يمكنك إدارة الدروس، الأصوات، والصور.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/admin/manage-lessons">
              <Button variant="default" className="text-lg px-6 py-3 h-auto">
                إدارة الدروس
              </Button>
            </Link>
            <Link to="/admin/manage-audio">
              <Button variant="default" className="text-lg px-6 py-3 h-auto">
                <Volume2 className="h-5 w-5 ml-2" /> إدارة الملفات الصوتية
              </Button>
            </Link>
            <Link to="/admin/manage-letters"> {/* New link */}
              <Button variant="default" className="text-lg px-6 py-3 h-auto">
                <BookOpen className="h-5 w-5 ml-2" /> إدارة الحروف
              </Button>
            </Link>
            <Button variant="default" className="text-lg px-6 py-3 h-auto">
              إدارة الصور
            </Button>
            <Button variant="default" className="text-lg px-6 py-3 h-auto">
              إدارة المستخدمين
            </Button>
          </div>
          <p className="text-md text-gray-600 mt-6">
            هذه الواجهة ستتصل بواجهة خلفية (API) لإدارة البيانات.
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

export default AdminDashboardPage;