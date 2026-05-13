import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectAgreementMutationRequest,
	UpdateProjectAgreementMutationResponse,
	UpdateProjectAgreementPathParams,
} from '../../../types/projectAgreements/UpdateProjectAgreement';

/**
 * @summary Обновить
 * @link /api/project-additional-agreements/:id
 */
export async function updateProjectAgreement(
	id: UpdateProjectAgreementPathParams['id'],
	data?: UpdateProjectAgreementMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectAgreementMutationResponse>> {
	const res = await client<
		UpdateProjectAgreementMutationResponse,
		UpdateProjectAgreementMutationRequest
	>({
		method: 'patch',
		url: `/api/project-additional-agreements/${id}`,
		data,
		...options,
	});
	return res;
}
