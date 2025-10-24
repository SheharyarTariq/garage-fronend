import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';
import path from 'path';

const nextConfig: NextConfig = {
  images: {
  domains: [
      'storage.googleapis.com',
      'lh3.googleusercontent.com',
      'mitaller-backend-71c262072bb0.herokuapp.com',
      '127.0.0.1',
      'randomuser.me',
      'res.cloudinary.com',
      'placehold.co',
      'mitaller-bucket.s3.us-east-2.amazonaws.com',
    ],

  },
  webpack(config) {
    config.resolve.alias = {
      ...config.resolve.alias,
      tinymce: path.resolve(__dirname, 'node_modules/tinymce'),
    };
    return config;
  },
  experimental: {
    authInterrupts: true,
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);

