import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectFinancesPathParams,
	GetProjectFinancesQueryResponse,
} from '../../../types/projects/GetProjectFinances';

/**
 * @summary Финансы
 * @link /api/projects/:id/finances
 */
export async function getProjectFinances(
	id: GetProjectFinancesPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectFinancesQueryResponse>> {
	const res = await client<GetProjectFinancesQueryResponse>({
		method: 'get',
		url: `/api/projects/${id}/finances`,
		...options,
	});
	return res;
}
