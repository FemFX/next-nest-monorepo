import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetWorkActsQueryParams,
	GetWorkActsQueryResponse,
} from '../../../types/workActs/GetWorkActs';

/**
 * @summary Список
 * @link /api/work-acts
 */
export async function getWorkActs(
	params?: GetWorkActsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetWorkActsQueryResponse>> {
	const res = await client<GetWorkActsQueryResponse>({
		method: 'get',
		url: '/api/work-acts',
		params,
		...options,
	});
	return res;
}
