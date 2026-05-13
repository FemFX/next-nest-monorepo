import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetWorkSubcontractorsPathParams,
	GetWorkSubcontractorsQueryResponse,
} from '../../../types/workSubcontractors/GetWorkSubcontractors';

/**
 * @summary Список
 * @link /api/works/:workId/subcontractors
 */
export async function getWorkSubcontractors(
	workId: GetWorkSubcontractorsPathParams['workId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetWorkSubcontractorsQueryResponse>> {
	const res = await client<GetWorkSubcontractorsQueryResponse>({
		method: 'get',
		url: `/api/works/${workId}/subcontractors`,
		...options,
	});
	return res;
}
