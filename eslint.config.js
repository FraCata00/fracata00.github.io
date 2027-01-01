import js from "@eslint/js";
import pluginVue from "eslint-plugin-vue";
import globals from "globals";

export default [
  { ignores: ["dist/**", "dist-ssr/**", "node_modules/**"] },
  js.configs.recommended,
  ...pluginVue.configs["flat/recommended"],
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, __BUILD_YEAR__: "readonly" },
    },
    rules: {
      "vue/multi-word-component-names": "off",
      // formatting-only preferences; we keep templates compact on purpose
      "vue/max-attributes-per-line": "off",
      "vue/singleline-html-element-content-newline": "off",
      "vue/attributes-order": "off",
      "vue/html-indent": "off",
      "vue/html-closing-bracket-newline": "off",
      "vue/first-attribute-linebreak": "off",
      "vue/html-self-closing": "off",
      // Vuetify has slots with a dot in the name
      "vue/valid-v-slot": ["error", { allowModifiers: true }],
    },
  },
];
