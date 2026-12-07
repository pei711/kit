import { sveltekit } from '@sveltejs/kit/vite';

const config = {
	csp: {
		directives: {
			'img-src': ['*', 'data:', 'blob:']
		}
	}
} satisfies Parameters<typeof sveltekit>[0];

void config;
