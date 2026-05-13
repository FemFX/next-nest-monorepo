import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'ManageEasy.ERP — ERP для малоэтажного строительства',
		short_name: 'ManageEasy ERP',
		description:
			'ERP-система для автоматизации и управления процессами в малоэтажном строительстве: контроль затрат, планирование ресурсов, ведение документации и управление проектами в одном веб-приложении.',
		start_url: '/',
		scope: '/',
		display: 'standalone',
		background_color: '#ffffff',
		theme_color: '#000000',
		lang: 'ru-RU',
		dir: 'ltr',
		display_override: ['standalone', 'minimal-ui'],
		categories: ['business', 'productivity', 'construction', 'management'],
		icons: [
			{
				src: '/web-app-manifest-192x192.png',
				sizes: '192x192',
				type: 'image/png',
				purpose: 'maskable',
			},
			{
				src: '/web-app-manifest-512x512.png',
				sizes: '512x512',
				type: 'image/png',
				purpose: 'maskable',
			},
			{
				src: '/android-chrome-192x192.png',
				sizes: '192x192',
				type: 'image/png',
			},
			{
				src: '/android-chrome-512x512.png',
				sizes: '512x512',
				type: 'image/png',
			},
			{ src: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
			{ src: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
			{ src: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
			{ src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
			{ src: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
			{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
		],
		screenshots: [
			{
				src: '/screenshots/1.png',
				sizes: '640x480',
				type: 'image/png',
				label: 'Главный экран',
			},
			{
				src: '/screenshots/2.png',
				sizes: '1280x720',
				type: 'image/png',
				label: 'Управление проектами',
				form_factor: 'wide',
			},
		],
		shortcuts: [
			{
				name: 'Проекты',
				short_name: 'Проекты',
				description: 'Быстрый доступ к разделу проектов',
				url: '/projects/construction',
				icons: [
					{
						src: '/shortcuts/projects.png',
						sizes: '192x192',
						type: 'image/png',
					},
				],
			},
			{
				name: 'Задачи',
				short_name: 'Задачи',
				description: 'Переход к разделу задач',
				url: '/tasks',
				icons: [
					{ src: '/shortcuts/tasks.png', sizes: '192x192', type: 'image/png' },
				],
			},
		],
		protocol_handlers: [{ protocol: 'web+manage', url: '/?handle=%s' }],
	};
}
