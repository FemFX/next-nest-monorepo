import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateWorkActMutationRequest,
	CreateWorkActMutationResponse,
} from '../../../types/workActs/CreateWorkAct';

/**
 * @summary Создать
 * @link /api/work-acts
 */
export async function createWorkAct(
	data: CreateWorkActMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateWorkActMutationResponse>> {
	const res = await client<
		CreateWorkActMutationResponse,
		CreateWorkActMutationRequest
	>({ method: 'post', url: '/api/work-acts', data, ...options });
	return res;
}
