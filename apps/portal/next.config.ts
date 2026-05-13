// @ts-ignore
import bundleAnalyzer from '@next/bundle-analyzer';
// import { withSentryConfig } from '@sentry/nextjs';
import type { NextConfig } from 'next';
import { createSecureHeaders } from 'next-secure-headers';

if (!process.env.NEXT_PUBLIC_API_URL) {
	throw new Error('process.env.NEXT_PUBLIC_API_URL not set');
}

const nextConfig: NextConfig = {
	poweredByHeader: false,
	compress: false,
	reactStrictMode: true,
	images: {
		unoptimized: true,
		formats: ['image/avif', 'image/webp'],
		domains: [process.env.NEXT_PUBLIC_API_URL],
	},
	transpilePackages: [
		'@vkontakte/vkui',
		'@gravity-ui/chartkit',
		'@gravity-ui/components',
		'@gravity-ui/date-components',
		'@gravity-ui/date-utils',
		'@gravity-ui/icons',
		'@gravity-ui/illustrations',
		'@gravity-ui/table',
		'@gravity-ui/uikit',
		'@dnd-kit/core',
		'@dnd-kit/modifiers',
		'@dnd-kit/sortable',
		'@dnd-kit/utilities',
		'@fullcalendar/core',
		'@fullcalendar/daygrid',
		'@fullcalendar/react',
		'@manage-easy.erp/auth',
		'@manage-easy/cn',
		'@manage-easy/data-table',
		'@manage-easy/decline-word',
		'@manage-easy/editable-fields',
		'@manage-easy/gantt',
		'@manage-easy/gravity-ui-extended',
		'@manage-easy/hook-forms',
		'@manage-easy/markdown-editor',
		'@manage-easy/name-js',
		'@manage-easy/number-to-word',
		'@manage-easy/sdk',
		'@manage-easy/ui',
		'@manage-easy/user-agent',
		'@manage-easy/utils',
		'@diplodoc/transform',
		'@gravity-ui/markdown-editor',
		'sanitize-html',
	],
	webpack: (config) => {
		config.resolve.fallback = {
			...config.resolve.fallback,
			fs: false,
			net: false,
		};
		config.externals.push({ canvas: 'commonjs canvas' });
		return config;
	},
	logging: {
		fetches: {
			fullUrl: true,
		},
	},
	expireTime: 31536000,
	sassOptions: {
		silenceDeprecations: ['legacy-js-api'],
	},
	modularizeImports: {
		'@vkontakte/vkui': {
			transform: '@vkontakte/vkui/dist/cssm',
			skipDefaultConversion: true,
		},
	},
	experimental: {
		authInterrupts: true,
		optimizePackageImports: [
			'@fancyapps/ui',
			'@gravity-ui/chartkit',
			'@gravity-ui/components',
			'@gravity-ui/date-components',
			'@gravity-ui/date-utils',
			'@gravity-ui/icons',
			'@gravity-ui/illustrations',
			'@gravity-ui/table',
			'@gravity-ui/uikit',
			'@manage-easy/ui',
			'@diplodoc/transform',
			'@manage-easy/markdown-editor',
			'@gravity-ui/markdown-editor',
		],
		turbo:
			process.env.NODE_ENV === 'development'
				? {
						resolveAlias: {
							fs: {
								// browserify-fs
								browser: './stubs/fs.js',
							},
						},
					}
				: undefined,
	},
	async headers() {
		return [
			{
				source: '/(.*)',
				headers: createSecureHeaders({
					forceHTTPSRedirect: [
						true,
						{ maxAge: 63_072_000, includeSubDomains: true, preload: true },
					],
					referrerPolicy: 'origin-when-cross-origin',
				}),
			},
			{
				source: '/:path*{/}?',
				headers: [{ key: 'X-Accel-Buffering', value: 'no' }],
			},
		];
	},
};

const withBundleAnalyzer = bundleAnalyzer({
	enabled: process.env.ANALYZE === 'true',
});

// if (process.env.NODE_ENV === 'production') {
// 	nextConfig = withSentryConfig(withBundleAnalyzer(nextConfig), {
// 		org: 'svod-building',
// 		project: 'me-dev',
// 		silent: !process.env.CI,
// 		widenClientFileUpload: true,
// 		// tunnelRoute: "/monitoring",
// 		// hideSourceMaps: true,
// 		disableLogger: true,
// 		automaticVercelMonitors: true,
// 	});
// }

export default nextConfig;
