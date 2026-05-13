import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectMediaMutationRequest,
	CreateProjectMediaMutationResponse,
	CreateProjectMediaPathParams,
} from '../../../types/projectMedia/CreateProjectMedia';

/**
 * @summary Создать
 * @link /api/project-media-files/:entityType/:entityId
 */
export async function createProjectMedia(
	entityId: CreateProjectMediaPathParams['entityId'],
	entityType: CreateProjectMediaPathParams['entityType'],
	data: CreateProjectMediaMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectMediaMutationResponse>> {
	const res = await client<
		CreateProjectMediaMutationResponse,
		CreateProjectMediaMutationRequest
	>({
		method: 'post',
		url: `/api/project-media-files/${entityType}/${entityId}`,
		data,
		...options,
	});
	return res;
}
