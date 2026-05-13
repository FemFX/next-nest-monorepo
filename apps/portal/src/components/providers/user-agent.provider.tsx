'use client';

import { type PropsWithChildren, createContext, use, useMemo } from 'react';

import { parseUserAgent } from '@manage-easy/user-agent';
import type { UserAgent } from '@manage-easy/user-agent';
import { useQuery } from '@tanstack/react-query';

export type UserAgentContextType = {
	userAgent: UserAgent;
};

const UserAgentContext = createContext<UserAgentContextType | null>(null);

export const useUserAgent = () => {
	const ctx = use(UserAgentContext);
	if (!ctx) {
		throw new Error('useUserAgent must be used within a <UserAgentProvider>');
	}

	return ctx.userAgent;
};

const getUserAgent = async () => {
	return parseUserAgent();
};

export const UserAgentProvider = ({
	children,
	userAgent: initialUserAgent,
}: Readonly<PropsWithChildren<{ userAgent: UserAgent }>>) => {
	const { data: userAgent } = useQuery({
		queryKey: ['user-agent'],
		queryFn: getUserAgent,
		initialData: initialUserAgent,
		refetchOnMount: 'always',
	});

	const value = useMemo(
		() => ({
			userAgent,
		}),
		[userAgent],
	);

	return (
		<UserAgentContext.Provider value={value}>
			{children}
		</UserAgentContext.Provider>
	);
};
