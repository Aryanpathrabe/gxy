import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const previewHost = process.env.TRAILHEAD_PREVIEW_HOST;

export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: previewHost ? [previewHost] : [],
  },
});
