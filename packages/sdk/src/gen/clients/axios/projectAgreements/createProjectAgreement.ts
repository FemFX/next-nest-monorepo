import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectAgreementMutationRequest,
	CreateProjectAgreementMutationResponse,
	CreateProjectAgreementPathParams,
} from '../../../types/projectAgreements/CreateProjectAgreement';

/**
 * @summary Создать
 * @link /api/projects/:projectId/additional-agreements
 */
export async function createProjectAgreement(
	projectId: CreateProjectAgreementPathParams['projectId'],
	data: CreateProjectAgreementMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectAgreementMutationResponse>> {
	const res = await client<
		CreateProjectAgreementMutationResponse,
		CreateProjectAgreementMutationRequest
	>({
		method: 'post',
		url: `/api/projects/${projectId}/additional-agreements`,
		data,
		...options,
	});
	return res;
}
