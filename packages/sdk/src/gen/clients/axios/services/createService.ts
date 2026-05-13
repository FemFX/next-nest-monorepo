import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateServiceMutationRequest,
	CreateServiceMutationResponse,
} from '../../../types/services/CreateService';

/**
 * @description Создание нового сервиса.
 * @summary Создать
 * @link /api/services
 */
export async function createService(
	data: CreateServiceMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateServiceMutationResponse>> {
	const res = await client<
		CreateServiceMutationResponse,
		CreateServiceMutationRequest
	>({ method: 'post', url: '/api/services', data, ...options });
	return res;
}
