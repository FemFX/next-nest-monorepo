import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectAgreementOnSpecificationLineMutationRequest,
	CreateProjectAgreementOnSpecificationLineMutationResponse,
	CreateProjectAgreementOnSpecificationLinePathParams,
} from '../../../types/projectAgreementsOnSpecificationLines/CreateProjectAgreementOnSpecificationLine';

/**
 * @summary Создать
 * @link /api/project-agreements/:agreementId/specification-lines
 */
export async function createProjectAgreementOnSpecificationLine(
	agreementId: CreateProjectAgreementOnSpecificationLinePathParams['agreementId'],
	data: CreateProjectAgreementOnSpecificationLineMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<
	ResponseConfig<CreateProjectAgreementOnSpecificationLineMutationResponse>
> {
	const res = await client<
		CreateProjectAgreementOnSpecificationLineMutationResponse,
		CreateProjectAgreementOnSpecificationLineMutationRequest
	>({
		method: 'post',
		url: `/api/project-agreements/${agreementId}/specification-lines`,
		data,
		...options,
	});
	return res;
}
