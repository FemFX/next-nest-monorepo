import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateWorkMutationRequest,
	UpdateWorkMutationResponse,
	UpdateWorkPathParams,
} from '../../../types/works/UpdateWork';

/**
 * @summary Обновить
 * @link /api/works/:id
 */
export async function updateWork(
	id: UpdateWorkPathParams['id'],
	data?: UpdateWorkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateWorkMutationResponse>> {
	const res = await client<
		UpdateWorkMutationResponse,
		UpdateWorkMutationRequest
	>({ method: 'patch', url: `/api/works/${id}`, data, ...options });
	return res;
}
