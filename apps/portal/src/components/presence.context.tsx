'use client';

import {
	PropsWithChildren,
	createContext,
	use,
	useCallback,
	useEffect,
	useState,
} from 'react';
import io, { Socket } from 'socket.io-client';

interface PresenceContextProps {
	onlineUsers: number[];
	fetchOnlineUsers: () => void;
}

const PresenceContext = createContext<PresenceContextProps | undefined>(
	undefined,
);

export function usePresence() {
	const context = use(PresenceContext);
	if (!context) {
		throw new Error('usePresence must be used within a PresenceProvider');
	}
	return context;
}

export function PresenceProvider({ children }: PropsWithChildren) {
	const [onlineUsers, setOnlineUsers] = useState<number[]>([]);
	const [socket, setSocket] = useState<Socket | null>(null);

	useEffect(() => {
		const newSocket = io(
			`${process.env.NEXT_PUBLIC_WS_URL as string}/presence`,
			{
				withCredentials: true,
			},
		);

		newSocket.on('connect', () => {
			console.log('Connected to Presence WebSocket');
		});

		newSocket.on('onlineUsers', (users: number[]) => {
			setOnlineUsers(users);
		});

		newSocket.on('disconnect', () => {
			setOnlineUsers([]);
		});

		setSocket(newSocket);

		return () => {
			newSocket.disconnect();
		};
	}, []);

	const fetchOnlineUsers = useCallback(() => {
		socket?.emit('getOnlineUsers');
	}, [socket]);

	return (
		<PresenceContext value={{ onlineUsers, fetchOnlineUsers }}>
			{children}
		</PresenceContext>
	);
}
