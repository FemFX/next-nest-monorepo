import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteWorkSubcontractorMutationResponse,
	DeleteWorkSubcontractorPathParams,
} from '../../../types/workSubcontractors/DeleteWorkSubcontractor';

/**
 * @summary Удалить
 * @link /api/works/:workId/subcontractors/:subcontractorId
 */
export async function deleteWorkSubcontractor(
	subcontractorId: DeleteWorkSubcontractorPathParams['subcontractorId'],
	workId: DeleteWorkSubcontractorPathParams['workId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteWorkSubcontractorMutationResponse>> {
	const res = await client<DeleteWorkSubcontractorMutationResponse>({
		method: 'delete',
		url: `/api/works/${workId}/subcontractors/${subcontractorId}`,
		...options,
	});
	return res;
}
