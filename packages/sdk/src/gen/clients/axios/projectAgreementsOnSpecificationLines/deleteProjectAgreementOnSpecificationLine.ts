import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectAgreementOnSpecificationLineMutationResponse,
	DeleteProjectAgreementOnSpecificationLinePathParams,
} from '../../../types/projectAgreementsOnSpecificationLines/DeleteProjectAgreementOnSpecificationLine';

/**
 * @summary Удалить
 * @link /api/project-agreements/:agreementId/specification-lines/:lineId
 */
export async function deleteProjectAgreementOnSpecificationLine(
	lineId: DeleteProjectAgreementOnSpecificationLinePathParams['lineId'],
	agreementId: DeleteProjectAgreementOnSpecificationLinePathParams['agreementId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<
	ResponseConfig<DeleteProjectAgreementOnSpecificationLineMutationResponse>
> {
	const res =
		await client<DeleteProjectAgreementOnSpecificationLineMutationResponse>({
			method: 'delete',
			url: `/api/project-agreements/${agreementId}/specification-lines/${lineId}`,
			...options,
		});
	return res;
}
