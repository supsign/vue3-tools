import js from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import vue from 'eslint-plugin-vue';
import globals from 'globals';

export default [
  { ignores: ['dist/**', 'coverage/**'] },
  js.configs.recommended,
  ...tseslint.configs['flat/recommended'],
  // Nach typescript-eslint, sonst ersetzt dessen Parser den von Vue.
  ...vue.configs['flat/recommended'],
  {
    files: ['**/*.{js,ts,vue}'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      '@typescript-eslint/consistent-type-definitions': 'off',
      '@typescript-eslint/prefer-function-type': 'off',
      'arrow-parens': ['error', 'always'],
      'comma-dangle': ['error', 'never'],
      'key-spacing': 'error',
      'object-curly-spacing': ['error', 'always'],
      'indent': ['warn', 2],
      'quotes': ['error', 'single'],
      'semi': ['error', 'always'],
      'space-infix-ops': 'error',
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/define-emits-declaration': ['error', 'type-based'],
      'vue/require-default-prop': 'off',
      'vue/script-indent': ['warn', 2],
      'vue/v-for-delimiter-style': ['error', 'in']
    }
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: { parser: '@typescript-eslint/parser' }
    },
    rules: { indent: 'off' }
  }
];
