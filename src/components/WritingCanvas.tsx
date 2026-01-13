"use client";

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Eraser } from 'lucide-react';

interface WritingCanvasProps {
  letter: string;
}

const WritingCanvas: React.FC<WritingCanvasProps> = ({ letter }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [canvasContext, setCanvasContext] = useState<CanvasRenderingContext2D | null>(null);

  const clearCanvas = useCallback((ctx: CanvasRenderingContext2D | null = canvasContext) => {
    if (ctx && canvasRef.current) {
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      ctx.fillStyle = 'hsl(var(--card))'; // Match card background
      ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'hsl(var(--primary))'; // Primary color for drawing
    }
  }, [canvasContext]);

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        setCanvasContext(ctx);
        // Set canvas dimensions for responsiveness
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        clearCanvas(ctx); // Clear canvas on initial load or letter change
      }
    }
  }, [clearCanvas]);

  useEffect(() => {
    setupCanvas();
    window.addEventListener('resize', setupCanvas);
    return () => {
      window.removeEventListener('resize', setupCanvas);
    };
  }, [letter, setupCanvas]); // Re-initialize canvas when letter changes or window resizes

  const startDrawing = ({ nativeEvent }: React.MouseEvent | React.TouchEvent) => {
    if (!canvasContext) return;
    const { offsetX, offsetY } = getCoordinates(nativeEvent);
    canvasContext.beginPath();
    canvasContext.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const draw = ({ nativeEvent }: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !canvasContext) return;
    const { offsetX, offsetY } = getCoordinates(nativeEvent);
    canvasContext.lineTo(offsetX, offsetY);
    canvasContext.stroke();
  };

  const stopDrawing = () => {
    if (!canvasContext) return;
    canvasContext.closePath();
    setIsDrawing(false);
  };

  const getCoordinates = (event: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { offsetX: 0, offsetY: 0 };

    let clientX, clientY;
    if (event instanceof MouseEvent) {
      clientX = event.clientX;
      clientY = event.clientY;
    } else { // TouchEvent
      clientX = event.touches[0].clientX;
      clientY = event.touches[0].clientY;
    }

    const rect = canvas.getBoundingClientRect();
    const offsetX = clientX - rect.left;
    const offsetY = clientY - rect.top;
    return { offsetX, offsetY };
  };

  return (
    <div className="flex flex-col items-center space-y-4 w-full">
      <div className="relative w-full aspect-video border border-input rounded-md overflow-hidden shadow-inner">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-crosshair"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
        <div className="absolute top-2 left-2 text-6xl font-extrabold text-gray-300 dark:text-gray-700 opacity-50 pointer-events-none">
          {letter}
        </div>
      </div>
      <div className="flex space-x-2">
        <Button onClick={() => clearCanvas()} variant="destructive" className="text-lg px-4 py-2">
          <Eraser className="h-5 w-5 mr-2" /> مسح اللوحة
        </Button>
      </div>
    </div>
  );
};

export default WritingCanvas;