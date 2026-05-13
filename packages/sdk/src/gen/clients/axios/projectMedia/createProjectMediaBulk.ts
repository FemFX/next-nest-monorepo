import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectMediaBulkMutationRequest,
	CreateProjectMediaBulkMutationResponse,
} from '../../../types/projectMedia/CreateProjectMediaBulk';

/**
 * @summary Создать
 * @link /api/project-media-files/bulk
 */
export async function createProjectMediaBulk(
	data: CreateProjectMediaBulkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectMediaBulkMutationResponse>> {
	const res = await client<
		CreateProjectMediaBulkMutationResponse,
		CreateProjectMediaBulkMutationRequest
	>({ method: 'post', url: '/api/project-media-files/bulk', data, ...options });
	return res;
}
