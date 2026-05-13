import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateWorkSubcontractorMutationRequest,
	UpdateWorkSubcontractorMutationResponse,
	UpdateWorkSubcontractorPathParams,
} from '../../../types/workSubcontractors/UpdateWorkSubcontractor';

/**
 * @summary Обновить
 * @link /api/works/:workId/subcontractors/:subcontractorId
 */
export async function updateWorkSubcontractor(
	subcontractorId: UpdateWorkSubcontractorPathParams['subcontractorId'],
	workId: UpdateWorkSubcontractorPathParams['workId'],
	data?: UpdateWorkSubcontractorMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateWorkSubcontractorMutationResponse>> {
	const res = await client<
		UpdateWorkSubcontractorMutationResponse,
		UpdateWorkSubcontractorMutationRequest
	>({
		method: 'patch',
		url: `/api/works/${workId}/subcontractors/${subcontractorId}`,
		data,
		...options,
	});
	return res;
}
