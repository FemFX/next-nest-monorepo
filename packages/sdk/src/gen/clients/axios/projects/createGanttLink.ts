import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateGanttLinkMutationRequest,
	CreateGanttLinkMutationResponse,
} from '../../../types/projects/CreateGanttLink';

/**
 * @summary Создать связь
 * @link /api/gantt-links
 */
export async function createGanttLink(
	data: CreateGanttLinkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateGanttLinkMutationResponse>> {
	const res = await client<
		CreateGanttLinkMutationResponse,
		CreateGanttLinkMutationRequest
	>({ method: 'post', url: '/api/gantt-links', data, ...options });
	return res;
}
