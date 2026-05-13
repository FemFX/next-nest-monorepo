import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateServiceMutationRequest,
	UpdateServiceMutationResponse,
	UpdateServicePathParams,
} from '../../../types/services/UpdateService';

/**
 * @description Обновление существующего сервиса.
 * @summary Обновить
 * @link /api/services/:id
 */
export async function updateService(
	id: UpdateServicePathParams['id'],
	data?: UpdateServiceMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateServiceMutationResponse>> {
	const res = await client<
		UpdateServiceMutationResponse,
		UpdateServiceMutationRequest
	>({ method: 'patch', url: `/api/services/${id}`, data, ...options });
	return res;
}
