import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetWorkActPathParams,
	GetWorkActQueryResponse,
} from '../../../types/workActs/GetWorkAct';

/**
 * @summary Найти
 * @link /api/work-acts/:id
 */
export async function getWorkAct(
	id: GetWorkActPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetWorkActQueryResponse>> {
	const res = await client<GetWorkActQueryResponse>({
		method: 'get',
		url: `/api/work-acts/${id}`,
		...options,
	});
	return res;
}
