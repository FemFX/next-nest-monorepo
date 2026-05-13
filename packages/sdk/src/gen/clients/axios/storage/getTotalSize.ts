import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetTotalSizeQueryResponse } from '../../../types/storage/GetTotalSize';

/**
 * @summary Размер диска
 * @link /api/storage/size
 */
export async function getTotalSize(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTotalSizeQueryResponse>> {
	const res = await client<GetTotalSizeQueryResponse>({
		method: 'get',
		url: '/api/storage/size',
		...options,
	});
	return res;
}
