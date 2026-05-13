import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetAuditTrailsQueryParams,
	GetAuditTrailsQueryResponse,
} from '../../../types/auditTrails/GetAuditTrails';

/**
 * @summary Список
 * @link /api/audit-trails/audit-trails
 */
export async function getAuditTrails(
	params?: GetAuditTrailsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetAuditTrailsQueryResponse>> {
	const res = await client<GetAuditTrailsQueryResponse>({
		method: 'get',
		url: '/api/audit-trails/audit-trails',
		params,
		...options,
	});
	return res;
}
