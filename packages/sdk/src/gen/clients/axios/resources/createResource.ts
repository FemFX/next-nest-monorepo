import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateResourceMutationRequest,
	CreateResourceMutationResponse,
} from '../../../types/resources/CreateResource';

/**
 * @summary Создать
 * @link /api/resources
 */
export async function createResource(
	data: CreateResourceMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateResourceMutationResponse>> {
	const res = await client<
		CreateResourceMutationResponse,
		CreateResourceMutationRequest
	>({ method: 'post', url: '/api/resources', data, ...options });
	return res;
}
