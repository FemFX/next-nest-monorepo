import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateStageMutationRequest,
	UpdateStageMutationResponse,
	UpdateStagePathParams,
} from '../../../types/stages/UpdateStage';

/**
 * @summary Обновить
 * @link /api/stages/:id
 */
export async function updateStage(
	id: UpdateStagePathParams['id'],
	data?: UpdateStageMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateStageMutationResponse>> {
	const res = await client<
		UpdateStageMutationResponse,
		UpdateStageMutationRequest
	>({ method: 'patch', url: `/api/stages/${id}`, data, ...options });
	return res;
}
