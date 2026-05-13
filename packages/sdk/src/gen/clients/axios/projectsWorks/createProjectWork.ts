import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectWorkMutationRequest,
	CreateProjectWorkMutationResponse,
	CreateProjectWorkPathParams,
} from '../../../types/projectsWorks/CreateProjectWork';

/**
 * @summary Создать
 * @link /api/project-stages/:stageId/works
 */
export async function createProjectWork(
	stageId: CreateProjectWorkPathParams['stageId'],
	data?: CreateProjectWorkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectWorkMutationResponse>> {
	const res = await client<
		CreateProjectWorkMutationResponse,
		CreateProjectWorkMutationRequest
	>({
		method: 'post',
		url: `/api/project-stages/${stageId}/works`,
		data,
		...options,
	});
	return res;
}
