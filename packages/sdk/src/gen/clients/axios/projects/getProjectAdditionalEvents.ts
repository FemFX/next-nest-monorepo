import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectAdditionalEventsPathParams,
	GetProjectAdditionalEventsQueryResponse,
} from '../../../types/projects/GetProjectAdditionalEvents';

/**
 * @summary Дополнительные события
 * @link /api/projects/:id/additional-events
 */
export async function getProjectAdditionalEvents(
	id: GetProjectAdditionalEventsPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectAdditionalEventsQueryResponse>> {
	const res = await client<GetProjectAdditionalEventsQueryResponse>({
		method: 'get',
		url: `/api/projects/${id}/additional-events`,
		...options,
	});
	return res;
}
