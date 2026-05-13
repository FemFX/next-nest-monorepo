import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GenerateArchitecturalProjectContractMutationResponse,
	GenerateArchitecturalProjectContractPathParams,
} from '../../../types/architecturalProjects/GenerateArchitecturalProjectContract';

/**
 * @summary Сгенерировать документ
 * @link /api/architectural-projects/:id/documents/generate
 */
export async function generateArchitecturalProjectContract(
	id: GenerateArchitecturalProjectContractPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<
	ResponseConfig<GenerateArchitecturalProjectContractMutationResponse>
> {
	const res =
		await client<GenerateArchitecturalProjectContractMutationResponse>({
			method: 'post',
			url: `/api/architectural-projects/${id}/documents/generate`,
			...options,
		});
	return res;
}
