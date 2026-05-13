'use client';

import type { PropsWithChildren } from 'react';

import { apiClient } from '@/lib/api-client';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { getQueryClient } from '@/lib/tanstack-query/create-query-client';

export function QueryProvider({
	children,
}: PropsWithChildren<{ enableDetectWaterfalls?: boolean }>) {
	// NOTE: Avoid useState when initializing the query client if you don't
	//       have a suspense boundary between this and the code that may
	//       suspend because React will throw away the client on the initial
	//       render if it suspends and there is no boundary
	const queryClient = getQueryClient();

	return (
		<QueryClientProvider client={queryClient}>
			<apiClient.ReactQueryProvider>
				{children}
				<ReactQueryDevtools
					buttonPosition="bottom-right"
					initialIsOpen={false}
				/>
			</apiClient.ReactQueryProvider>
		</QueryClientProvider>
	);
}
