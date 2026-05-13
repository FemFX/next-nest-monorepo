import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectAgreementOnSpecificationLinesPathParams,
	GetProjectAgreementOnSpecificationLinesQueryResponse,
} from '../../../types/projectAgreementsOnSpecificationLines/GetProjectAgreementOnSpecificationLines';

/**
 * @summary Список
 * @link /api/project-agreements/:agreementId/specification-lines
 */
export async function getProjectAgreementOnSpecificationLines(
	agreementId: GetProjectAgreementOnSpecificationLinesPathParams['agreementId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<
	ResponseConfig<GetProjectAgreementOnSpecificationLinesQueryResponse>
> {
	const res =
		await client<GetProjectAgreementOnSpecificationLinesQueryResponse>({
			method: 'get',
			url: `/api/project-agreements/${agreementId}/specification-lines`,
			...options,
		});
	return res;
}
