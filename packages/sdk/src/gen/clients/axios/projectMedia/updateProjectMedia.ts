import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectMediaMutationRequest,
	UpdateProjectMediaMutationResponse,
	UpdateProjectMediaPathParams,
} from '../../../types/projectMedia/UpdateProjectMedia';

/**
 * @summary Обновить
 * @link /api/project-media-files/:id
 */
export async function updateProjectMedia(
	id: UpdateProjectMediaPathParams['id'],
	data?: UpdateProjectMediaMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectMediaMutationResponse>> {
	const res = await client<
		UpdateProjectMediaMutationResponse,
		UpdateProjectMediaMutationRequest
	>({
		method: 'patch',
		url: `/api/project-media-files/${id}`,
		data,
		...options,
	});
	return res;
}
