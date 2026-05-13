import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateWorkActMutationRequest,
	UpdateWorkActMutationResponse,
	UpdateWorkActPathParams,
} from '../../../types/workActs/UpdateWorkAct';

/**
 * @summary Обновить
 * @link /api/work-acts/:id
 */
export async function updateWorkAct(
	id: UpdateWorkActPathParams['id'],
	data?: UpdateWorkActMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateWorkActMutationResponse>> {
	const res = await client<
		UpdateWorkActMutationResponse,
		UpdateWorkActMutationRequest
	>({ method: 'patch', url: `/api/work-acts/${id}`, data, ...options });
	return res;
}
