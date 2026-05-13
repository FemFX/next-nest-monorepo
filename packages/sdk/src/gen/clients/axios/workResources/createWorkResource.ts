import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateWorkResourceMutationRequest,
	CreateWorkResourceMutationResponse,
	CreateWorkResourcePathParams,
} from '../../../types/workResources/CreateWorkResource';

/**
 * @summary Создать
 * @link /api/works/:workId/resources
 */
export async function createWorkResource(
	workId: CreateWorkResourcePathParams['workId'],
	data: CreateWorkResourceMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateWorkResourceMutationResponse>> {
	const res = await client<
		CreateWorkResourceMutationResponse,
		CreateWorkResourceMutationRequest
	>({
		method: 'post',
		url: `/api/works/${workId}/resources`,
		data,
		...options,
	});
	return res;
}
