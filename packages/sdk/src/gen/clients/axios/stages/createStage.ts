import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateStageMutationRequest,
	CreateStageMutationResponse,
} from '../../../types/stages/CreateStage';

/**
 * @summary Создать
 * @link /api/stages
 */
export async function createStage(
	data: CreateStageMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateStageMutationResponse>> {
	const res = await client<
		CreateStageMutationResponse,
		CreateStageMutationRequest
	>({ method: 'post', url: '/api/stages', data, ...options });
	return res;
}
