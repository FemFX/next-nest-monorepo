import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetResourcePathParams,
	GetResourceQueryResponse,
} from '../../../types/resources/GetResource';

/**
 * @summary Найти
 * @link /api/resources/:id
 */
export async function getResource(
	id: GetResourcePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetResourceQueryResponse>> {
	const res = await client<GetResourceQueryResponse>({
		method: 'get',
		url: `/api/resources/${id}`,
		...options,
	});
	return res;
}
