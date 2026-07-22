export const APP_CONFIG = {
  name: "SGCP",
  fullName: "Système de Gestion de Carrière du Personnel",

  version: "1.0.0",

  slogan: "Historiser • Sécuriser • Valoriser",

  company: "République du Sénégal",

  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api",

  defaultLanguage: "fr",

  defaultTheme: "light",
} as const;