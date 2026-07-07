module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  rules: {
    // Warns if a file exports something a component shouldn't (helps Vite's
    // Fast Refresh work correctly during development).
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    // We prefer explicit return types on exported functions in a codebase
    // this size, but allow inference for quick internal helpers.
    '@typescript-eslint/explicit-module-boundary-types': 'off',
  },
};
