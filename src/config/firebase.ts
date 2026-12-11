/**
 * Configuração do app Web do Firebase (projeto fernandinho-barbearia).
 *
 * Onde pegar: Console do Firebase → ⚙ Configurações do projeto → Seus apps → app Web → "SDK setup and configuration" → Config.
 * Cole os valores abaixo. Esses dados NÃO são secretos (vão para o navegador de qualquer jeito) —
 * quem protege o banco são as regras em firestore.rules. Por isso podem ficar no repositório,
 * e o build do Codespace já sai ligado no Firebase, sem depender de .env.local.
 *
 * Se existir .env.local com NEXT_PUBLIC_FIREBASE_*, ele tem prioridade.
 * Enquanto apiKey estiver vazio, o site roda em MODO DEMONSTRAÇÃO (dados só no navegador).
 */
export const firebaseWebConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyB632bBdU38h4ogCtQX86pnJVeWqSf2680",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "fernandinho-barbearia.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "fernandinho-barbearia",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "fernandinho-barbearia.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "987780211960",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:987780211960:web:3e0624799d376077ec470d",
};
