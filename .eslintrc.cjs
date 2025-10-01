module.exports = {
  root: true,
  parserOptions: {
    project: "./tsconfig.json",
  },
  extends: ["next", "next/core-web-vitals", "plugin:prettier/recommended"],
  rules: {
    "prettier/prettier": [
      "error",
      {
        endOfLine: "auto",
      },
    ],
  },
};


