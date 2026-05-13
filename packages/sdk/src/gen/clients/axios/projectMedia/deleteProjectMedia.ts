import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectMediaMutationResponse,
	DeleteProjectMediaPathParams,
} from '../../../types/projectMedia/DeleteProjectMedia';

/**
 * @summary Удалить
 * @link /api/project-media-files/:id
 */
export async function deleteProjectMedia(
	id: DeleteProjectMediaPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectMediaMutationResponse>> {
	const res = await client<DeleteProjectMediaMutationResponse>({
		method: 'delete',
		url: `/api/project-media-files/${id}`,
		...options,
	});
	return res;
}
