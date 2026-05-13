import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectSpecificationLineOptionsQueryParams,
	GetProjectSpecificationLineOptionsQueryResponse,
} from '../../../types/projectSpecificationLines/GetProjectSpecificationLineOptions';

/**
 * @summary Опции
 * @link /api/project-specification-lines/options
 */
export async function getProjectSpecificationLineOptions(
	params?: GetProjectSpecificationLineOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectSpecificationLineOptionsQueryResponse>> {
	const res = await client<GetProjectSpecificationLineOptionsQueryResponse>({
		method: 'get',
		url: '/api/project-specification-lines/options',
		params,
		...options,
	});
	return res;
}
