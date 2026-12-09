import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const htmlPages = [
  'index.html',
  'employees.html',
  'employee-profile.html',
  'add-employee.html',
  'departments.html',
  'attendance.html',
  'leave.html',
  'payroll.html',
  'payslip.html',
  'settings.html',
];

export default defineConfig(() => {
  const input: Record<string, string> = {};
  for (const page of htmlPages) {
    const fullPath = path.resolve(__dirname, page);
    if (fs.existsSync(fullPath)) {
      input[page.replace('.html', '')] = fullPath;
    }
  }

  return {
    base: './',
    build: {
      rollupOptions: {
        input,
      },
    },
    plugins: [
      {
        name: 'copy-static-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const staticAssets = path.resolve(__dirname, 'assets');
          const distAssets = path.resolve(distDir, 'assets');
          if (fs.existsSync(distDir) && fs.existsSync(staticAssets)) {
            fs.cpSync(staticAssets, distAssets, {recursive: true, force: true});
          }
          const staticCss = path.resolve(__dirname, 'css');
          const distCss = path.resolve(distDir, 'css');
          if (fs.existsSync(distDir) && fs.existsSync(staticCss)) {
            fs.cpSync(staticCss, distCss, {recursive: true, force: true});
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
