'use client';

import { useState, useEffect } from 'react';
import { WebcamCapture } from '../components/WebcamCapture';
import { FileUpload } from '../components/FileUpload';
import { VerificationResults } from '../components/VerificationResults';
import { useOcrVerifier } from '../hooks/useOcrVerifier';
import { OcrResult } from '../types/types';

export default function KycPage() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const { isLoading, error, ocrResult, verifyImage } = useOcrVerifier();

  useEffect(() => {
    // Check if device is mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Check initially
    checkMobile();

    // Add resize listener
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleCapture = (image: string) => {
    setImageSrc(image);
    if (isMobile) {
      verifyImage(image);
    }
  };

  const handleVerifyClick = () => {
    if (imageSrc) {
      verifyImage(imageSrc);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-8 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="w-full max-w-3xl bg-white p-10 rounded-2xl shadow-xl backdrop-blur-sm bg-opacity-95">
        <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
          Verificación de Identidad (KYC)
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {!isMobile && (
            <WebcamCapture onCapture={handleCapture} />
          )}

          <div className={`flex flex-col items-center space-y-6 ${isMobile ? 'col-span-1' : ''}`}>
            <FileUpload onFileSelect={handleCapture} autoVerify={isMobile} />
            {imageSrc && (
              <div className="mt-6 w-full">
                <h3 className="font-semibold text-xl mb-3 text-gray-700">Vista Previa:</h3>
                <div className="relative rounded-xl overflow-hidden shadow-lg">
                  <img src={imageSrc} alt="ID preview" className="w-full h-auto" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
            )}
          </div>
        </div>

        {(!isMobile || isLoading) && (
          <div className="mt-10 text-center">
            {!isMobile && (
              <button 
                onClick={handleVerifyClick} 
                disabled={!imageSrc || isLoading}
                className="group relative inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-white bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl overflow-hidden shadow-lg transition-all duration-300 transform hover:scale-[1.02] disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed"
              >
                <span className="relative flex items-center space-x-2">
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Verificando...</span>
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span>Extraer Información</span>
                    </>
                  )}
                </span>
              </button>
            )}
            {isMobile && isLoading && (
              <div className="flex items-center justify-center space-x-2 text-gray-600">
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Verificando...</span>
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="mt-6 p-4 bg-red-50 rounded-xl border border-red-200">
            <p className="flex items-center justify-center text-red-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </p>
          </div>
        )}

        {ocrResult && (
          <VerificationResults result={ocrResult} />
        )}
      </div>
    </main>
  );
}
