import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetWorkPathParams,
	GetWorkQueryResponse,
} from '../../../types/works/GetWork';

/**
 * @summary Найти
 * @link /api/works/:id
 */
export async function getWork(
	id: GetWorkPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetWorkQueryResponse>> {
	const res = await client<GetWorkQueryResponse>({
		method: 'get',
		url: `/api/works/${id}`,
		...options,
	});
	return res;
}
