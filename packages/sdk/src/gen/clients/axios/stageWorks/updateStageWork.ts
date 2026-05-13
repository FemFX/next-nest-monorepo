import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateStageWorkMutationRequest,
	UpdateStageWorkMutationResponse,
	UpdateStageWorkPathParams,
} from '../../../types/stageWorks/UpdateStageWork';

/**
 * @summary Обновить
 * @link /api/stages/:stageId/works/:workId
 */
export async function updateStageWork(
	workId: UpdateStageWorkPathParams['workId'],
	stageId: UpdateStageWorkPathParams['stageId'],
	data?: UpdateStageWorkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateStageWorkMutationResponse>> {
	const res = await client<
		UpdateStageWorkMutationResponse,
		UpdateStageWorkMutationRequest
	>({
		method: 'patch',
		url: `/api/stages/${stageId}/works/${workId}`,
		data,
		...options,
	});
	return res;
}
