import type { Metadata } from 'next';

import { InnerPage } from '@/app/(authenticated)/storage/_v2/inner/inner';
import { getFolderQueryOptions } from '@manage-easy/sdk/hooks/folders';
import { getStorageItemsQueryOptions } from '@manage-easy/sdk/hooks/storage';
import {
	HydrationBoundary,
	QueryClient,
	dehydrate,
} from '@tanstack/react-query';
import { SearchParams } from 'nuqs/server';
import { storageSearchParamsCache } from './_v2/search-params.parser';

export const metadata: Metadata = {
	title: 'Диск',
};

type PageProps = {
	searchParams: Promise<SearchParams>;
};

export default async function StoragePage({ searchParams }: PageProps) {
	const query = new QueryClient();

	const { folderId } = storageSearchParamsCache.parse(await searchParams);

	await query.prefetchQuery(getFolderQueryOptions(folderId));
	await query.prefetchQuery(getStorageItemsQueryOptions({ folderId }));

	return (
		<HydrationBoundary state={dehydrate(query)}>
			<InnerPage />
		</HydrationBoundary>
	);
}
