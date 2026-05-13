import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetWorkActsOptionsQueryParams,
	GetWorkActsOptionsQueryResponse,
} from '../../../types/workActs/GetWorkActsOptions';

/**
 * @summary Опции
 * @link /api/work-acts/options
 */
export async function getWorkActsOptions(
	params?: GetWorkActsOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetWorkActsOptionsQueryResponse>> {
	const res = await client<GetWorkActsOptionsQueryResponse>({
		method: 'get',
		url: '/api/work-acts/options',
		params,
		...options,
	});
	return res;
}
