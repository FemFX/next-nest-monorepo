import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateTaskChecklistMutationRequest,
	CreateTaskChecklistMutationResponse,
	CreateTaskChecklistPathParams,
} from '../../../types/taskChecklists/CreateTaskChecklist';

/**
 * @summary Создать
 * @link /api/tasks/:id/checklists
 */
export async function createTaskChecklist(
	id: CreateTaskChecklistPathParams['id'],
	data: CreateTaskChecklistMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateTaskChecklistMutationResponse>> {
	const res = await client<
		CreateTaskChecklistMutationResponse,
		CreateTaskChecklistMutationRequest
	>({ method: 'post', url: `/api/tasks/${id}/checklists`, data, ...options });
	return res;
}
