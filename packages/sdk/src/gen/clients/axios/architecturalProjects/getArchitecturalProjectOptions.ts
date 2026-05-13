import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetArchitecturalProjectOptionsQueryParams,
	GetArchitecturalProjectOptionsQueryResponse,
} from '../../../types/architecturalProjects/GetArchitecturalProjectOptions';

/**
 * @summary Опции
 * @link /api/architectural-projects/options
 */
export async function getArchitecturalProjectOptions(
	params?: GetArchitecturalProjectOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetArchitecturalProjectOptionsQueryResponse>> {
	const res = await client<GetArchitecturalProjectOptionsQueryResponse>({
		method: 'get',
		url: '/api/architectural-projects/options',
		params,
		...options,
	});
	return res;
}
