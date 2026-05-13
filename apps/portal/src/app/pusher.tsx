'use client';
import { useUser } from '@/components/providers/session.provider';
import * as PusherPush from '@pusher/push-notifications-web';
import Pusher from 'pusher-js';
import { useEffect } from 'react';
import { toast } from 'sonner';

const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY ?? '', {
	cluster: 'eu',
});

Pusher.logToConsole = true;

export const PusherBeamsSetup = () => {
	const user = useUser();
	useEffect(() => {
		const initPusher = async () => {
			console.log('Initializing Pusher Beams...');

			if ('serviceWorker' in navigator) {
				try {
					// const permission = await Notification.requestPermission();
					// if (permission !== 'granted') return;
					const registration =
						await navigator.serviceWorker.register('/service-worker.js');
					console.log('Service Worker registered:', registration);

					const beams = new PusherPush.Client({
						instanceId: process.env.NEXT_PUBLIC_PUSHER_INSTANCE_ID ?? '',
					});

					await beams.start();
					console.log('Pusher Beams started');

					await beams.addDeviceInterest(`user-${user.id}`);
					console.log(`Subscribed to interest: user-${user.id}`);

					// const response = await fetch(
					// 	'http://localhost:8080/api/pusher/notifications/send',
					// 	{
					// 		method: 'POST',
					// 		headers: {
					// 			'Content-Type': 'application/json',
					// 		},
					// 		body: JSON.stringify({
					// 			userId: '1',
					// 			title: 'New Message',
					// 			message: 'You have a new notification!',
					// 		}),
					// 	},
					// );
					// console.log('Notification sent:', await response.json());
				} catch (error) {
					console.error('Error during setup:', error);
				}
			} else {
				console.error('Service Worker is NOT supported');
			}
		};

		initPusher();
	}, [user]);

	useEffect(() => {
		navigator.serviceWorker.addEventListener('message', (event) => {
			console.log('New notification received:', event.data);
		});
	}, []);

	const channel = pusher.subscribe(`user-${user.id}`);
	channel.bind('my-event', (data: { message: string }) => {
		console.log('📢 Получено событие:', data.message);
		toast('Новое уведомление', {
			id: 'notification',
			description: data.message,
		});
	});

	return null;
};
