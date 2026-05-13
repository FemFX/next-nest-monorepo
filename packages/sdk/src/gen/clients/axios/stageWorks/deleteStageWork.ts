import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteStageWorkMutationResponse,
	DeleteStageWorkPathParams,
} from '../../../types/stageWorks/DeleteStageWork';

/**
 * @summary Удалить
 * @link /api/stages/:stageId/works/:workId
 */
export async function deleteStageWork(
	workId: DeleteStageWorkPathParams['workId'],
	stageId: DeleteStageWorkPathParams['stageId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteStageWorkMutationResponse>> {
	const res = await client<DeleteStageWorkMutationResponse>({
		method: 'delete',
		url: `/api/stages/${stageId}/works/${workId}`,
		...options,
	});
	return res;
}
