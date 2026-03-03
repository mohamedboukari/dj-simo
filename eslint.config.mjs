import nextConfig from 'eslint-config-next';
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = [
  ...nextConfig,
  ...nextCoreWebVitals,
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      '.vscode/**',
      '.env*',
      'package.json',
      'package-lock.json',
    ],
  },
];

export default eslintConfig;
