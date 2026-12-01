import tseslint from "typescript-eslint";

export default [
    {
        files: ["src/**/*.ts"],
        languageOptions: { parser: tseslint.parser },
        plugins: { "@typescript-eslint": tseslint.plugin },
        rules: {
            "@typescript-eslint/typedef": ["error", {
                variableDeclaration: true,
                arrayDestructuring: true,
                objectDestructuring: true,
                memberVariableDeclaration: true,
                parameter: true,
                arrowParameter: true
            }]
        }
    }
];
