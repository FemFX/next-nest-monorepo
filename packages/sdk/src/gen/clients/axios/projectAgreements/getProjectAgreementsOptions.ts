import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectAgreementsOptionsQueryParams,
	GetProjectAgreementsOptionsQueryResponse,
} from '../../../types/projectAgreements/GetProjectAgreementsOptions';

/**
 * @summary Опции
 * @link /api/projects/additional-agreements/options
 */
export async function getProjectAgreementsOptions(
	params?: GetProjectAgreementsOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectAgreementsOptionsQueryResponse>> {
	const res = await client<GetProjectAgreementsOptionsQueryResponse>({
		method: 'get',
		url: '/api/projects/additional-agreements/options',
		params,
		...options,
	});
	return res;
}
