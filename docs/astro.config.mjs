// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { repo, branch, site, base } from './site.config.mjs';

// https://astro.build/config
export default defineConfig({
	site,
	base,
	integrations: [
		starlight({
			title: 'dotfiles',
			description: 'Declarative NixOS configuration for multiple machines.',
			logo: { src: './src/assets/profile.png', alt: 'QuackHack duck mascot' },
			favicon: '/favicon.png',
			social: [{ icon: 'github', label: 'GitHub', href: repo }],
			editLink: { baseUrl: `${repo}/edit/${branch}/docs/` },
			customCss: ['./src/styles/custom.css'],
			lastUpdated: true,
			sidebar: [
				{ label: 'Home', link: '/' },
			],
		}),
	],
});
