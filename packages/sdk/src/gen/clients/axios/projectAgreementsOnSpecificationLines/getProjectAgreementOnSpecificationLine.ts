import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectAgreementOnSpecificationLinePathParams,
	GetProjectAgreementOnSpecificationLineQueryResponse,
} from '../../../types/projectAgreementsOnSpecificationLines/GetProjectAgreementOnSpecificationLine';

/**
 * @summary Поиск
 * @link /api/project-agreements/:agreementId/specification-lines/:lineId
 */
export async function getProjectAgreementOnSpecificationLine(
	lineId: GetProjectAgreementOnSpecificationLinePathParams['lineId'],
	agreementId: GetProjectAgreementOnSpecificationLinePathParams['agreementId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<
	ResponseConfig<GetProjectAgreementOnSpecificationLineQueryResponse>
> {
	const res = await client<GetProjectAgreementOnSpecificationLineQueryResponse>(
		{
			method: 'get',
			url: `/api/project-agreements/${agreementId}/specification-lines/${lineId}`,
			...options,
		},
	);
	return res;
}
