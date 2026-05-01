import dotenv from "dotenv";
import path from "path";

// 1️⃣ Load .env explicitly
dotenv.config({ path: path.join(process.cwd(), ".env") });

// 2️⃣ List all required environment variables
const requiredEnvVars = [
  "NODE_ENV",
  "PORT",
  "DATABASE_URL",
  // "ACCESS_TOKEN_SECRET",
  // "REFRESH_TOKEN_SECRET",
  // "ACCESS_TOKEN_EXPIRES_IN",
  // "REFRESH_TOKEN_EXPIRES_IN",
  // "BCRYPT_SALT_ROUNDS",
  // "CLOUDINARY_API_SECRET",
  // "CLOUDINARY_CLOUD_NAME",
  // "CLOUDINARY_API_KEY",
  // "OPENROUTER_API_KEY",
  // "STRIPE_SECRET_KEY",
  // "EMAIL",
  // "APP_PASS",
  // "RESET_PASS_TOKEN",
  // "RESET_PASS_TOKEN_EXPIRES_IN",
  // "RESET_PASS_LINK",

];

// 3️⃣ Validate that all required variables exist
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`Environment variable ${envVar} is not defined`);
  }
}

// 4️⃣ Define the config object with proper types
const config = {
  // Environment
  nodeEnv: process.env.NODE_ENV as "development" | "production" | "test",
  isProduction: process.env.NODE_ENV === "production",
  port: Number(process.env.PORT),



  // // bcryptJs
  bcryptSaltRounds: Number(process.env.BCRYPT_SALT_ROUNDS),

  // Database
  databaseUrl: process.env.DATABASE_URL as string,

  // JWT
  accessTokenSecret: process.env.ACCESS_TOKEN_SECRET as string,
  refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET as string,
  accessTokenExpiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN as string,
  refreshTokenExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN as string,
  cloudinary: {
    apiKey: process.env.CLOUDINARY_API_KEY as string,
    apiSecret: process.env.CLOUDINARY_API_SECRET as string,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME as string
  },
  openRouterApiKey: process.env.OPENROUTER_API_KEY as string,
  stripeSecretKey: process.env.STRIPE_SECRET_KEY as string,
  email: process.env.EMAIL as string,
  appPass: process.env.APP_PASS as string,
  resetPassToken: process.env.RESET_PASS_TOKEN as string,
  resetPassTokenExpiresIn: process.env.RESET_PASS_TOKEN_EXPIRES_IN as string,
  resetPassLink: process.env.RESET_PASS_LINK as string
};

export default config;