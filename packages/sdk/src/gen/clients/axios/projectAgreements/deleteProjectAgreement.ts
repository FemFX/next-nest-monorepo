import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectAgreementMutationResponse,
	DeleteProjectAgreementPathParams,
} from '../../../types/projectAgreements/DeleteProjectAgreement';

/**
 * @summary Удалить
 * @link /api/project-additional-agreements/:id
 */
export async function deleteProjectAgreement(
	id: DeleteProjectAgreementPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectAgreementMutationResponse>> {
	const res = await client<DeleteProjectAgreementMutationResponse>({
		method: 'delete',
		url: `/api/project-additional-agreements/${id}`,
		...options,
	});
	return res;
}
