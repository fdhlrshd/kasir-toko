import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Driver database harus tetap di node_modules saat runtime serverless Vercel.
  serverExternalPackages: ["mariadb", "@prisma/adapter-mariadb"],
};

export default nextConfig;
