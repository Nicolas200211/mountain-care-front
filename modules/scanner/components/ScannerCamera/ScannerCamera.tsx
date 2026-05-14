"use client";

import Webcam from "react-webcam";
import { useCallback, useRef, useState } from "react";

interface ScannerCameraProps {
  onScanComplete: () => void;
}

export const ScannerCamera = ({ onScanComplete }: ScannerCameraProps) => {
  const webcamRef = useRef<Webcam>(null);
  const [isScanning, setIsScanning] = useState(false);

  const startScan = useCallback(() => {
    setIsScanning(true);

    setTimeout(() => {
      setIsScanning(false);
      onScanComplete();
    }, 3500);
  }, [onScanComplete]);

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-2xl mx-auto">
      <div className="relative w-full aspect-[3/4] md:aspect-[4/3] bg-gray-100 dark:bg-[#0D0D0D] border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          videoConstraints={{ facingMode: "user" }}
          className="w-full h-full object-cover"
          mirrored={true}
        />

        {}
        <div className="absolute inset-0 pointer-events-none">
          {}
          <div className="absolute top-8 left-8 w-12 h-12 border-t-4 border-l-4 border-emerald-500 rounded-tl-xl opacity-70"></div>
          <div className="absolute top-8 right-8 w-12 h-12 border-t-4 border-r-4 border-emerald-500 rounded-tr-xl opacity-70"></div>
          <div className="absolute bottom-8 left-8 w-12 h-12 border-b-4 border-l-4 border-emerald-500 rounded-bl-xl opacity-70"></div>
          <div className="absolute bottom-8 right-8 w-12 h-12 border-b-4 border-r-4 border-emerald-500 rounded-br-xl opacity-70"></div>

          {}
          {isScanning && (
            <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between overflow-hidden">
              <div className="w-full h-1 bg-emerald-400 shadow-[0_0_20px_#34d399] animate-[scan_2s_ease-in-out_infinite] absolute z-10"></div>
              <div className="w-full h-full bg-emerald-500/10 animate-[pulse_1s_ease-in-out_infinite]"></div>
            </div>
          )}
        </div>
      </div>

      <div className="text-center">
        {!isScanning ? (
          <button
            onClick={startScan}
            className="font-mono text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 dark:bg-white dark:text-[#0D0D0D] dark:hover:bg-gray-200 px-8 py-4 rounded-xl transition-all duration-300 shadow-lg"
          >
            INICIAR ANÁLISIS FACIAL
          </button>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <span className="flex h-4 w-4 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
            </span>
            <p className="font-mono text-sm text-emerald-600 dark:text-emerald-400">
              ANALIZANDO BIOMÉTRICOS...
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { top: 0; }
          50% { top: 100%; }
          100% { top: 0; }
        }
      `}</style>
    </div>
  );
};
