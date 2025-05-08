import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import prettier from "eslint-plugin-prettier";

export default [
  js.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: {
      js,
      react: pluginReact,
      prettier
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.es2021,
        ...globals.node,
        window: true,
        document: true,
        navigator: true,
        Platform: true,
        Dimensions: true,
        StyleSheet: true,
        module: true,
        require: true,
        __dirname: true,
        __filename: true
      },
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true
        }
      }
    },
    rules: {
      "no-unused-vars": ["error", {
        "vars": "all",
        "args": "after-used",
        "ignoreRestSiblings": false,
        "varsIgnorePattern": "^_",
        "argsIgnorePattern": "^_"
      }],
      "no-undef": "error",
      "react/jsx-uses-react": "off",
      "react/react-in-jsx-scope": "off",
      "react/jsx-uses-vars": "error",
      "react/prop-types": "warn",
      "react/require-default-props": "off",
      "prettier/prettier": ["error", {}, { "usePrettierrc": true }],
      "arrow-body-style": "off",
      "prefer-arrow-callback": "off",
      "no-console": ["error", { 
        "allow": ["error", "warn", "info"] 
      }]
    }
  },
  pluginReact.configs.flat.recommended
];