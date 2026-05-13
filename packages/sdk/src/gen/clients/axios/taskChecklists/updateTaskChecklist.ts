import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateTaskChecklistMutationRequest,
	UpdateTaskChecklistMutationResponse,
	UpdateTaskChecklistPathParams,
} from '../../../types/taskChecklists/UpdateTaskChecklist';

/**
 * @summary Обновить
 * @link /api/task-checklists/:id
 */
export async function updateTaskChecklist(
	id: UpdateTaskChecklistPathParams['id'],
	data?: UpdateTaskChecklistMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateTaskChecklistMutationResponse>> {
	const res = await client<
		UpdateTaskChecklistMutationResponse,
		UpdateTaskChecklistMutationRequest
	>({ method: 'patch', url: `/api/task-checklists/${id}`, data, ...options });
	return res;
}
