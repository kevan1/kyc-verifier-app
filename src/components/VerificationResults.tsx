import React from 'react';
import { OcrResult } from '../types/types';

interface VerificationResultsProps {
  result: OcrResult;
}

export const VerificationResults: React.FC<VerificationResultsProps> = ({ result }) => {
  return (
    <div className="mt-8 p-8 bg-white rounded-xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
          Resultados de la Verificación
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-lg">
        <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
          <p className="font-semibold text-gray-600 mb-2 text-base md:text-lg">Nombre:</p>
          <p className="text-gray-900 font-medium break-words">{result.nombre || 'No detectado'}</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
          <p className="font-semibold text-gray-600 mb-2 text-base md:text-lg">Apellido:</p>
          <p className="text-gray-900 font-medium break-words">{result.apellido || 'No detectado'}</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
          <p className="font-semibold text-gray-600 mb-2 text-base md:text-lg">Nacionalidad:</p>
          <p className="text-gray-900 font-medium break-words">{result.nacionalidad || 'No detectado'}</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
          <p className="font-semibold text-gray-600 mb-2 text-base md:text-lg">Fecha de Nacimiento:</p>
          <p className="text-gray-900 font-medium break-words">{result.fechaNacimiento || 'No detectado'}</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors col-span-1 md:col-span-2">
          <p className="font-semibold text-gray-600 mb-2 text-base md:text-lg">Edad:</p>
          <p className="text-gray-900 font-medium break-words">{result.edad ? `${result.edad} años` : 'No detectado'}</p>
        </div>
      </div>
    </div>
  );
};
