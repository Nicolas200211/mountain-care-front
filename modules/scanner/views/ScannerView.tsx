"use client";

import { useState } from "react";
import { ScannerCamera } from "../components/ScannerCamera/ScannerCamera";
import { ScannerResults } from "../components/ScannerResults/ScannerResults";

type ScannerState = 'IDLE' | 'RESULTS';

export const ScannerView = () => {
  const [scannerState, setScannerState] = useState<ScannerState>('IDLE');

  const handleScanComplete = () => {
    setScannerState('RESULTS');
  };

  const handleReset = () => {
    setScannerState('IDLE');
  };

  return (
    <div className="flex flex-col gap-12 w-full pb-16 pt-8">
      <div className="text-center flex flex-col items-center gap-4 max-w-2xl mx-auto px-4">
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Escáner Facial IA
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Utiliza la cámara de tu dispositivo para analizar tu piel en tiempo real y recibir una rutina dermatológica 100% personalizada.
        </p>
      </div>

      <div className="px-4">
        {scannerState === 'IDLE' && (
          <ScannerCamera onScanComplete={handleScanComplete} />
        )}
        
        {scannerState === 'RESULTS' && (
          <ScannerResults onReset={handleReset} />
        )}
      </div>
    </div>
  );
};
