'use client';

import {
	type PropsWithChildren,
	createContext,
	useContext,
	useMemo,
} from 'react';

import type { SessionEntity } from '@manage-easy/sdk/types';

export const SessionContext = createContext<SessionEntity | null>(null);

export function SessionProvider({
	children,
	session,
}: Readonly<PropsWithChildren<{ session: SessionEntity | null }>>) {
	const value = useMemo(() => session, [session]);

	return <SessionContext value={value}>{children}</SessionContext>;
}

export const useSession = () => {
	const session = useContext(SessionContext);
	if (!session) {
		throw new Error('useSession must be used within a <SessionProvider>');
	}
	if (!session) {
		throw new Error('Unauthorized');
	}

	return session;
};

export const useUser = () => {
	const ctx = useContext(SessionContext);
	if (!ctx) {
		throw new Error('useSession must be used within a <SessionProvider>');
	}
	if (!ctx.user) {
		throw new Error('Unauthorized');
	}

	return ctx.user;
};
