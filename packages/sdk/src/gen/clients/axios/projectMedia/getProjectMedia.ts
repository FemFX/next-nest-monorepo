import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectMediaQueryParams,
	GetProjectMediaQueryResponse,
} from '../../../types/projectMedia/GetProjectMedia';

/**
 * @summary Список
 * @link /api/project-media-files
 */
export async function getProjectMedia(
	params?: GetProjectMediaQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectMediaQueryResponse>> {
	const res = await client<GetProjectMediaQueryResponse>({
		method: 'get',
		url: '/api/project-media-files',
		params,
		...options,
	});
	return res;
}
