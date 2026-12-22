import {defineConfig} from 'oxlint';

export default defineConfig({
	categories: {
		correctness: 'warn',
	},
	options: {
		typeAware: true,
		typeCheck: true,
	},
	rules: {
		'default-case': 'off',
		'eslint/no-inline-comments': 'off',
		'eslint/one-var': 'off',
		'eslint/sort-imports': 'off', // Disabled because import sorting is handled by oxfmt
		'func-style': 'off',
		'no-magic-numbers': 'off',
		'no-undefined': 'off',
		'prefer-named-capture-group': 'off',
		'sort-keys': 'off',
		'unicorn/filename-case': 'off',
		'unicorn/no-array-reduce': 'off',
		'unicorn/no-array-reverse': 'off',
		'unicorn/no-null': 'off',
		'unicorn/prefer-spread': 'off',
		'unicorn/switch-case-braces': 'off',
		'no-unnecessary-type-parameters': 'off',
		'typescript/prefer-readonly-parameter-types': 'off',
		'typescript/promise-function-async': 'off',
		'typescript/no-unsafe-type-assertion': 'off',
		'typescript/no-confusing-void-expression': 'off',
		'typescript/no-base-to-string': 'off', // fix this later
	},
	overrides: [
		{
			files: ['**/*.test.ts', '**/*.test-d.ts', 'test/**/*.ts'],
			rules: {
				'typescript/no-explicit-any': 'off',
				'no-useless-undefined': 'off',
				'no-inferrable-types': 'off',
				'typescript/no-unnecessary-type-arguments': 'off',
				'typescript/no-confusing-void-expression': 'off',
			},
		},
	],
});
