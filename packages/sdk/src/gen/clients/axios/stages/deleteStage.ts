import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteStageMutationResponse,
	DeleteStagePathParams,
} from '../../../types/stages/DeleteStage';

/**
 * @summary Удалить
 * @link /api/stages/:id
 */
export async function deleteStage(
	id: DeleteStagePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteStageMutationResponse>> {
	const res = await client<DeleteStageMutationResponse>({
		method: 'delete',
		url: `/api/stages/${id}`,
		...options,
	});
	return res;
}
