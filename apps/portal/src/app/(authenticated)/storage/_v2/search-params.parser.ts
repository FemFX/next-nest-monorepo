import { createSearchParamsCache, parseAsInteger } from 'nuqs/server';

export const storageSearchParamsCache = createSearchParamsCache({
	folderId: parseAsInteger.withDefault(0),
});
