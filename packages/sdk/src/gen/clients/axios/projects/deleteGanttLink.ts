import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteGanttLinkMutationResponse,
	DeleteGanttLinkPathParams,
} from '../../../types/projects/DeleteGanttLink';

/**
 * @summary Удалить связь
 * @link /api/gantt-links/:source/:target
 */
export async function deleteGanttLink(
	target: DeleteGanttLinkPathParams['target'],
	source: DeleteGanttLinkPathParams['source'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteGanttLinkMutationResponse>> {
	const res = await client<DeleteGanttLinkMutationResponse>({
		method: 'delete',
		url: `/api/gantt-links/${source}/${target}`,
		...options,
	});
	return res;
}
