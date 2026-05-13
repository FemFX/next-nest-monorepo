import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetWorkActItemPathParams,
	GetWorkActItemQueryResponse,
} from '../../../types/workActItems/GetWorkActItem';

/**
 * @summary Найти
 * @link /api/work-act-items/:id
 */
export async function getWorkActItem(
	id: GetWorkActItemPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetWorkActItemQueryResponse>> {
	const res = await client<GetWorkActItemQueryResponse>({
		method: 'get',
		url: `/api/work-act-items/${id}`,
		...options,
	});
	return res;
}
