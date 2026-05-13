import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateResourceMutationRequest,
	UpdateResourceMutationResponse,
	UpdateResourcePathParams,
} from '../../../types/resources/UpdateResource';

/**
 * @summary Обновить
 * @link /api/resources/:id
 */
export async function updateResource(
	id: UpdateResourcePathParams['id'],
	data?: UpdateResourceMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateResourceMutationResponse>> {
	const res = await client<
		UpdateResourceMutationResponse,
		UpdateResourceMutationRequest
	>({ method: 'patch', url: `/api/resources/${id}`, data, ...options });
	return res;
}
