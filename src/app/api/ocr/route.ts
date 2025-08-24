import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';

const MODEL_NAME = 'gemini-1.5-flash';

/**
 * Calculates age based on a birth date string (YYYY-MM-DD).
 * @param birthDateString The date of birth.
 * @returns The calculated age.
 */
function calculateAge(birthDateString: string): number | undefined {
  try {
    const birthDate = new Date(birthDateString);
    // Check if the date is valid
    if (isNaN(birthDate.getTime())) {
      return undefined;
    }

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  } catch (e) {
    return undefined;
  }
}


export async function POST(req: NextRequest) {
  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: 'No image data provided.' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API key not configured.' }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    const generationConfig = {
      temperature: 0.2,
      topK: 32,
      topP: 1,
      maxOutputTokens: 4096,
    };

    const safetySettings = [
      { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
      { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
      { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
      { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
    ];

    const imagePart = {
      inlineData: {
        data: imageBase64.split(',')[1], // Remove the "data:image/jpeg;base64," part
        mimeType: 'image/jpeg',
      },
    };

    const prompt = `
      Analiza la imagen de este documento de identidad (DNI). Extrae únicamente los siguientes datos y devuélvelos en formato JSON. No incluyas ninguna otra explicación o texto introductorio, solo el objeto JSON.
      1.  nombre (string)
      2.  apellido (string)
      3.  nacionalidad (string) el código de país ISO 3166-1 alfa-2. Por ejemplo: AR para Argentina, US para Estados Unidos.
      4.  fechaNacimiento (string) en formato YYYY-MM-DD.

      Ejemplo de respuesta:
      {
        "nombre": "Juan",
        "apellido": "Perez",
        "nacionalidad": "AR",
        "fechaNacimiento": "1990-05-15"
      }
    `;

    const result = await model.generateContent({
        contents: [{ role: "user", parts: [imagePart, {text: prompt}] }],
        generationConfig,
        safetySettings,
      });

    const responseText = result.response.text();
    const geminiResponse = JSON.parse(responseText.replace(/```json|```/g, '').trim());
    
    // Calculate age from fechaNacimiento
    const edad = calculateAge(geminiResponse.fechaNacimiento);

    // Prepare final response for the frontend
    const finalResponse = {
      ...geminiResponse,
      edad: edad
    };

    return NextResponse.json(finalResponse);

  } catch (error) {
    console.error('Error processing image with Gemini:', error);
    return NextResponse.json({ error: 'Failed to process image.' }, { status: 500 });
  }
}