import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateGanttWorkMutationRequest,
	UpdateGanttWorkMutationResponse,
	UpdateGanttWorkPathParams,
} from '../../../types/projects/UpdateGanttWork';

/**
 * @summary Обновить работу
 * @link /api/gantt-works/:id
 */
export async function updateGanttWork(
	id: UpdateGanttWorkPathParams['id'],
	data?: UpdateGanttWorkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateGanttWorkMutationResponse>> {
	const res = await client<
		UpdateGanttWorkMutationResponse,
		UpdateGanttWorkMutationRequest
	>({ method: 'patch', url: `/api/gantt-works/${id}`, data, ...options });
	return res;
}
