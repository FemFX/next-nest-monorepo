import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetProjectLabelsQueryResponse } from '../../../types/projectLabels/GetProjectLabels';

/**
 * @summary Список
 * @link /api/project-labels
 */
export async function getProjectLabels(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectLabelsQueryResponse>> {
	const res = await client<GetProjectLabelsQueryResponse>({
		method: 'get',
		url: '/api/project-labels',
		...options,
	});
	return res;
}
