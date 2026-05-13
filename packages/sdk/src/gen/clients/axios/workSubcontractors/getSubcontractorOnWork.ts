import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetSubcontractorOnWorkPathParams,
	GetSubcontractorOnWorkQueryResponse,
} from '../../../types/workSubcontractors/GetSubcontractorOnWork';

/**
 * @summary Найти
 * @link /api/works/:workId/subcontractors/:subcontractorId
 */
export async function getSubcontractorOnWork(
	subcontractorId: GetSubcontractorOnWorkPathParams['subcontractorId'],
	workId: GetSubcontractorOnWorkPathParams['workId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSubcontractorOnWorkQueryResponse>> {
	const res = await client<GetSubcontractorOnWorkQueryResponse>({
		method: 'get',
		url: `/api/works/${workId}/subcontractors/${subcontractorId}`,
		...options,
	});
	return res;
}
