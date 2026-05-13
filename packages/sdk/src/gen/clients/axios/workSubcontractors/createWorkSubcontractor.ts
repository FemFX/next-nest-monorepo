import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateWorkSubcontractorMutationRequest,
	CreateWorkSubcontractorMutationResponse,
	CreateWorkSubcontractorPathParams,
} from '../../../types/workSubcontractors/CreateWorkSubcontractor';

/**
 * @summary Создать
 * @link /api/works/:workId/subcontractors
 */
export async function createWorkSubcontractor(
	workId: CreateWorkSubcontractorPathParams['workId'],
	data: CreateWorkSubcontractorMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateWorkSubcontractorMutationResponse>> {
	const res = await client<
		CreateWorkSubcontractorMutationResponse,
		CreateWorkSubcontractorMutationRequest
	>({
		method: 'post',
		url: `/api/works/${workId}/subcontractors`,
		data,
		...options,
	});
	return res;
}
