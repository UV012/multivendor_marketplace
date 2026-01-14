// prisma.config.ts
import { defineConfig, env } from '@prisma/config';

export default defineConfig({
  schema: 'multi-vendor-marketplace/prisma/schema.prisma', // Adjust path if needed
  datasource: {
    url: env('DATABASE_URL'),
  },
  // Optional: If you want to use the specific generator output
  // generator: { ... } 
});