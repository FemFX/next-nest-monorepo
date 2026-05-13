import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteTaskMutationResponse,
	DeleteTaskPathParams,
} from '../../../types/tasks/DeleteTask';

/**
 * @summary Удалить
 * @link /api/tasks/:id
 */
export async function deleteTask(
	id: DeleteTaskPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteTaskMutationResponse>> {
	const res = await client<DeleteTaskMutationResponse>({
		method: 'delete',
		url: `/api/tasks/${id}`,
		...options,
	});
	return res;
}
