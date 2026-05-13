import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetTaskLabelsQueryResponse } from '../../../types/taskLabels/GetTaskLabels';

/**
 * @summary Список
 * @link /api/task-labels
 */
export async function getTaskLabels(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTaskLabelsQueryResponse>> {
	const res = await client<GetTaskLabelsQueryResponse>({
		method: 'get',
		url: '/api/task-labels',
		...options,
	});
	return res;
}
