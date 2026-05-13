import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateWorkMutationRequest,
	CreateWorkMutationResponse,
} from '../../../types/works/CreateWork';

/**
 * @summary Создать
 * @link /api/works
 */
export async function createWork(
	data: CreateWorkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateWorkMutationResponse>> {
	const res = await client<
		CreateWorkMutationResponse,
		CreateWorkMutationRequest
	>({ method: 'post', url: '/api/works', data, ...options });
	return res;
}
