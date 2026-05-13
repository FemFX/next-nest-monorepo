import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectTitlePathParams,
	GetProjectTitleQueryResponse,
} from '../../../types/projects/GetProjectTitle';

/**
 * @summary Получить название
 * @link /api/projects/:id/title
 */
export async function getProjectTitle(
	id: GetProjectTitlePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectTitleQueryResponse>> {
	const res = await client<GetProjectTitleQueryResponse>({
		method: 'get',
		url: `/api/projects/${id}/title`,
		...options,
	});
	return res;
}
