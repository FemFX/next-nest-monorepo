import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetStorageObjectBySha256PathParams,
	GetStorageObjectBySha256QueryResponse,
} from '../../../types/storage/GetStorageObjectBySha256';

/**
 * @summary Найти по sha256
 * @link /api/storage/objects-by-hash/:hash
 */
export async function getStorageObjectBySha256(
	hash: GetStorageObjectBySha256PathParams['hash'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetStorageObjectBySha256QueryResponse>> {
	const res = await client<GetStorageObjectBySha256QueryResponse>({
		method: 'get',
		url: `/api/storage/objects-by-hash/${hash}`,
		...options,
	});
	return res;
}
