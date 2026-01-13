"use client";

import React from "react";
import { Link } from "react-router-dom";
import { MadeWithDyad } from "./made-with-dyad";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="bg-primary text-primary-foreground p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold hover:text-accent-foreground transition-colors">
            تطبيق تعليم العربية
          </Link>
          <nav>
            <ul className="flex space-x-4">
              <li>
                <Link to="/learn/alphabet" className="text-lg hover:text-accent-foreground transition-colors">
                  تعلم الأبجدية
                </Link>
              </li>
              <li>
                <Link to="/admin/dashboard" className="text-lg hover:text-accent-foreground transition-colors">
                  لوحة الإدارة
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main className="flex-grow container mx-auto p-4">
        {children}
      </main>
      <footer className="bg-secondary text-secondary-foreground p-4 text-center shadow-inner">
        <p className="text-sm">جميع الحقوق محفوظة &copy; 2024</p>
        <MadeWithDyad />
      </footer>
    </div>
  );
};

export default Layout;