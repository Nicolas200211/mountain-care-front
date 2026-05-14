"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

export const InstallButton = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);

  const [showFallbackModal, setShowFallbackModal] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    const handleAppInstalled = () => {
      setIsInstallable(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstallable(false);
      }
      setDeferredPrompt(null);
    } else {
      setShowFallbackModal(true);
    }
  };

  return (
    <>
      <button
        onClick={handleInstallClick}
        className="fixed bottom-24 md:bottom-6 left-4 md:left-6 z-40 flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white px-5 py-3 md:py-3.5 rounded-full text-sm font-bold shadow-lg shadow-emerald-500/30 transition-all hover:scale-105 active:scale-95 animate-in slide-in-from-bottom-6 fade-in duration-500"
        title="Instalar Mountain Care en tu dispositivo"
      >
        <Download className="w-5 h-5 animate-bounce" />
        <span className="hidden sm:inline">Instalar App</span>
      </button>

      {showFallbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-[#161616] p-6 rounded-2xl shadow-xl max-w-md w-full border border-gray-100 dark:border-white/10">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Instalación Manual Requerida
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
              Tu navegador requiere que instales la aplicación de forma manual o el icono de la aplicación aún no está configurado correctamente.
            </p>
            <ul className="flex flex-col gap-4 text-sm text-gray-700 dark:text-gray-300 mb-6">
              <li className="flex items-start gap-3">
                <div className="bg-gray-100 dark:bg-white/5 p-2 rounded-lg text-emerald-600">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <strong className="block text-gray-900 dark:text-white">iOS (iPhone/iPad)</strong>
                  Toca el botón Compartir y selecciona Añadir a inicio.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-gray-100 dark:bg-white/5 p-2 rounded-lg text-emerald-600">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <strong className="block text-gray-900 dark:text-white">Escritorio (PC)</strong>
                  Busca el icono de instalación en la parte derecha de la barra de direcciones.
                </div>
              </li>
            </ul>
            <button
              onClick={() => setShowFallbackModal(false)}
              className="w-full py-3 bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-black rounded-xl font-bold transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
};
