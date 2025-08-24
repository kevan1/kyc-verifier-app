import { useState } from 'react';
import { OcrResult, UseOcrVerifierResult } from '../types/types';

export const useOcrVerifier = (): UseOcrVerifierResult => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ocrResult, setOcrResult] = useState<OcrResult | null>(null);

  const verifyImage = async (imageData: string) => {
    if (!imageData) return;

    setIsLoading(true);
    setError(null);
    setOcrResult(null);

    try {
      const response = await fetch('/api/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: imageData }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || `Error from server: ${response.statusText}`);
      }

      const data: OcrResult = await response.json();
      setOcrResult(data);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    error,
    ocrResult,
    verifyImage
  };
};
