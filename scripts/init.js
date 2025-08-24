#!/usr/bin/env node

const readline = require('readline');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function init() {
  console.log('🚀 Inicializando KYC Verifier App...\n');

  // Verificar que estamos en el directorio correcto
  if (!fs.existsSync('package.json')) {
    console.error('❌ Error: Este script debe ejecutarse en el directorio raíz del proyecto');
    process.exit(1);
  }

  // Solicitar la API key de Gemini
  const geminiKey = await new Promise((resolve) => {
    rl.question('Por favor, ingresa tu API key de Gemini: ', (answer) => {
      resolve(answer.trim());
    });
  });

  // Actualizar .env.local
  const envContent = `GEMINI_API_KEY=${geminiKey}
NEXT_PUBLIC_APP_NAME=KYC Verifier
NEXT_PUBLIC_APP_DESCRIPTION=Verificación de identidad mediante OCR
`;

  fs.writeFileSync('.env.local', envContent);
  console.log('✅ Archivo .env.local creado exitosamente');

  // Instalar dependencias
  console.log('\n📦 Instalando dependencias...');
  execSync('npm install', { stdio: 'inherit' });

  console.log('\n🎉 Inicialización completada!');
  console.log('\nPara iniciar el proyecto:');
  console.log('1. npm run dev');
  console.log('2. Abre http://localhost:3000 en tu navegador\n');

  rl.close();
}

init().catch((error) => {
  console.error('❌ Error durante la inicialización:', error);
  process.exit(1);
});
