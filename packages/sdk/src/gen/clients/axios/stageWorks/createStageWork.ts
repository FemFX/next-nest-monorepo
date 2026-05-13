import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateStageWorkMutationRequest,
	CreateStageWorkMutationResponse,
	CreateStageWorkPathParams,
} from '../../../types/stageWorks/CreateStageWork';

/**
 * @summary Создать
 * @link /api/stages/:stageId/works
 */
export async function createStageWork(
	stageId: CreateStageWorkPathParams['stageId'],
	data: CreateStageWorkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateStageWorkMutationResponse>> {
	const res = await client<
		CreateStageWorkMutationResponse,
		CreateStageWorkMutationRequest
	>({ method: 'post', url: `/api/stages/${stageId}/works`, data, ...options });
	return res;
}
