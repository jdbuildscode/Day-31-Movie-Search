export default {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["@testing-library/jest-dom"],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "<rootDir>/__mocks__/fileMock.js",
  },
  globals: {
    "ts-jest": {
      tsconfig: {
        jsx: "react-jsx",
        module: "esnext",
      },
    },
    "import.meta": {
      env: {
        VITE_TMDB_TOKEN: "test-token",
      },
    },
  },
};
