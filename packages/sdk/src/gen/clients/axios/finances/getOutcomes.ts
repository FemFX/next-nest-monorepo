import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetOutcomesQueryParams,
	GetOutcomesQueryResponse,
} from '../../../types/finances/GetOutcomes';

/**
 * @summary Расходы
 * @link /api/finances/outcomes
 */
export async function getOutcomes(
	params?: GetOutcomesQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetOutcomesQueryResponse>> {
	const res = await client<GetOutcomesQueryResponse>({
		method: 'get',
		url: '/api/finances/outcomes',
		params,
		...options,
	});
	return res;
}
