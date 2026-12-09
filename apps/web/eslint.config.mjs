import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';

const compat = new FlatCompat({
  recommendedConfigFilename: 'next/core-web-vitals',
});

export default [
  { ignores: ['node_modules/', '.next/', 'dist/'] },
  js.configs.recommended,
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
];
