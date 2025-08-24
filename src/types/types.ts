export interface OcrResult {
  nombre?: string;
  apellido?: string;
  nacionalidad?: string;
  fechaNacimiento?: string;
  edad?: number;
}

export interface UseOcrVerifierResult {
  isLoading: boolean;
  error: string | null;
  ocrResult: OcrResult | null;
  verifyImage: (imageData: string) => Promise<void>;
}
