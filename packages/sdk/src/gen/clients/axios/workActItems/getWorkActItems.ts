import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetWorkActItemsPathParams,
	GetWorkActItemsQueryResponse,
} from '../../../types/workActItems/GetWorkActItems';

/**
 * @summary Список
 * @link /api/work-acts/:id/items
 */
export async function getWorkActItems(
	id: GetWorkActItemsPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetWorkActItemsQueryResponse>> {
	const res = await client<GetWorkActItemsQueryResponse>({
		method: 'get',
		url: `/api/work-acts/${id}/items`,
		...options,
	});
	return res;
}
