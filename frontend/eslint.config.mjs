import nextVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...nextVitals,
  { ignores: ['.next/**', 'node_modules/**'] },
  {
    // Advisory React Compiler rule; the flagged effects (initial data fetch,
    // matchMedia check) are intentional.
    rules: { 'react-hooks/set-state-in-effect': 'warn' },
  },
];

export default config;
