import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectAgreementOnSpecificationLineMutationRequest,
	UpdateProjectAgreementOnSpecificationLineMutationResponse,
	UpdateProjectAgreementOnSpecificationLinePathParams,
} from '../../../types/projectAgreementsOnSpecificationLines/UpdateProjectAgreementOnSpecificationLine';

/**
 * @summary Обновить
 * @link /api/project-agreements/:agreementId/specification-lines/:lineId
 */
export async function updateProjectAgreementOnSpecificationLine(
	lineId: UpdateProjectAgreementOnSpecificationLinePathParams['lineId'],
	agreementId: UpdateProjectAgreementOnSpecificationLinePathParams['agreementId'],
	data: UpdateProjectAgreementOnSpecificationLineMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<
	ResponseConfig<UpdateProjectAgreementOnSpecificationLineMutationResponse>
> {
	const res = await client<
		UpdateProjectAgreementOnSpecificationLineMutationResponse,
		UpdateProjectAgreementOnSpecificationLineMutationRequest
	>({
		method: 'patch',
		url: `/api/project-agreements/${agreementId}/specification-lines/${lineId}`,
		data,
		...options,
	});
	return res;
}
