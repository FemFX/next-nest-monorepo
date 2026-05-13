import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectSpecificationLineMutationResponse,
	DeleteProjectSpecificationLinePathParams,
} from '../../../types/projectSpecificationLines/DeleteProjectSpecificationLine';

/**
 * @summary Удалить
 * @link /api/project-specification-lines/:id
 */
export async function deleteProjectSpecificationLine(
	id: DeleteProjectSpecificationLinePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectSpecificationLineMutationResponse>> {
	const res = await client<DeleteProjectSpecificationLineMutationResponse>({
		method: 'delete',
		url: `/api/project-specification-lines/${id}`,
		...options,
	});
	return res;
}
