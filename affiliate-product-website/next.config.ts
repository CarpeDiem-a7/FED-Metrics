import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['example.com'], // Add your image domains here
  },
  env: {
    MONGODB_URI: process.env.MONGODB_URI, // MongoDB connection string
    API_URL: process.env.API_URL, // Base API URL
  },
};

export default nextConfig;