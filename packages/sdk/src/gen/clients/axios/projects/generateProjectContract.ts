import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GenerateProjectContractMutationResponse,
	GenerateProjectContractPathParams,
} from '../../../types/projects/GenerateProjectContract';

/**
 * @summary Сгенерировать документ
 * @link /api/projects/:id/documents/generate
 */
export async function generateProjectContract(
	id: GenerateProjectContractPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GenerateProjectContractMutationResponse>> {
	const res = await client<GenerateProjectContractMutationResponse>({
		method: 'post',
		url: `/api/projects/${id}/documents/generate`,
		...options,
	});
	return res;
}
