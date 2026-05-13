'use client';

import { AxiosError } from '@manage-easy/sdk/client';
import {
	MutationCache,
	QueryCache,
	QueryClient,
	defaultShouldDehydrateQuery,
	isServer,
} from '@tanstack/react-query';
import { toast } from 'sonner';

export function makeQueryClient() {
	return new QueryClient({
		defaultOptions: {
			queries: {
				retry: 3,
				gcTime: 5 * 60 * 1000, // Cache data for 5 minutes (in milliseconds)
				staleTime: 2 * 60 * 1000, // Keep stale data for 2 minutes (in milliseconds)
				throwOnError: false,
			},
			dehydrate: {
				shouldDehydrateQuery: (query) =>
					defaultShouldDehydrateQuery(query) ||
					query.state.status === 'pending',
			},
			mutations: {
				throwOnError: false,
			},
		},
		queryCache: new QueryCache({
			onError: (error) => {
				if (error instanceof AxiosError) {
					toast.error(
						error.response?.data?.message?.toString() ||
							error.message?.toString(),
					);
				} else {
					toast.error(error?.message?.toString());
				}
			},
		}),
		mutationCache: new MutationCache({
			onSuccess: () => {
				toast.success('Успех', {
					id: 'success',
				});
			},
			onError: (error) => {
				if (error instanceof AxiosError) {
					const data = error.response?.data?.message;
					if (Array.isArray(data)) {
						for (const message of data) {
							toast.error(message?.toString());
						}
					} else {
						toast.error(data?.toString() || error.message?.toString());
					}
				} else {
					toast.error(error?.message?.toString());
				}
			},
		}),
	});
}

let browserQueryClient: QueryClient | undefined = undefined;

export const getQueryClient = (): QueryClient => {
	if (isServer) {
		// Server: always make a new query client
		return makeQueryClient();
	}
	// Browser: make a new query client if we don't already have one
	// This is very important, so we don't re-make a new client if React
	// suspends during the initial render. This may not be needed if we
	// have a suspense boundary BELOW the creation of the query client
	if (!browserQueryClient) {
		browserQueryClient = makeQueryClient();
	}

	return browserQueryClient;
};
