import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "node_modules/**",
      "next-env.d.ts",
      "worklog-next/**",
      "tmp/**",
    ],
  },
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      // Many integrations wrap untyped third-party REST APIs (Google, Slack,
      // Jira, HubSpot, …). `any` at those boundaries is pragmatic; surface it
      // as a warning to burn down incrementally rather than blocking CI.
      "@typescript-eslint/no-explicit-any": "warn",
      // The OAuth "connect" links intentionally use <a> to hit server API
      // routes (e.g. /api/auth/slack) that 302-redirect to the provider.
      // <Link> is for page navigation and would break this flow.
      "@next/next/no-html-link-for-pages": "off",
      // New in eslint-plugin-react-hooks v7 (bundled with eslint-config-next 16).
      // Surface pre-existing client hydration effects as warnings to burn down
      // incrementally rather than blocking the Next.js 16 upgrade.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
  {
    files: ["**/__tests__/**/*.{ts,tsx}", "**/*.test.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-require-imports": "off",
    },
  },
]

export default eslintConfig
