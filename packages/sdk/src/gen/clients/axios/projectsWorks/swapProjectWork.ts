import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	SwapProjectWorkMutationRequest,
	SwapProjectWorkMutationResponse,
	SwapProjectWorkPathParams,
} from '../../../types/projectsWorks/SwapProjectWork';

/**
 * @summary Переставить
 * @link /api/project-stages/:stageId/works/:id/swap
 */
export async function swapProjectWork(
	id: SwapProjectWorkPathParams['id'],
	stageId: SwapProjectWorkPathParams['stageId'],
	data: SwapProjectWorkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<SwapProjectWorkMutationResponse>> {
	const res = await client<
		SwapProjectWorkMutationResponse,
		SwapProjectWorkMutationRequest
	>({
		method: 'post',
		url: `/api/project-stages/${stageId}/works/${id}/swap`,
		data,
		...options,
	});
	return res;
}
