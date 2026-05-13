import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateStageWorkMutationRequest,
	UpdateStageWorkMutationResponse,
	UpdateStageWorkPathParams,
} from '../../types/stageWorks/UpdateStageWork';

type UpdateStageWorkClient = typeof client<
	UpdateStageWorkMutationResponse,
	Error,
	UpdateStageWorkMutationRequest
>;
type UpdateStageWork = {
	data: UpdateStageWorkMutationResponse;
	error: Error;
	request: UpdateStageWorkMutationRequest;
	pathParams: UpdateStageWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateStageWorkMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateStageWorkClient>[0]>;
		return: Awaited<ReturnType<UpdateStageWorkClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/stages/:stageId/works/:workId
 */
export function useUpdateStageWork(
	options: {
		mutation?: UseMutationOptions<
			UpdateStageWork['response'],
			UpdateStageWork['error'],
			{
				workId: UpdateStageWorkPathParams['workId'];
				stageId: UpdateStageWorkPathParams['stageId'];
				data?: UpdateStageWork['request'];
			}
		>;
		client?: UpdateStageWork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useUpdateStageWork');
	return useMutation({
		mutationFn: async ({ workId, stageId, data }) => {
			const res = await client<
				UpdateStageWork['data'],
				UpdateStageWork['error'],
				UpdateStageWork['request']
			>({
				method: 'patch',
				url: `/api/stages/${stageId}/works/${workId}`,
				data,
				...clientOptions,
			});
			return res.data;
		},
		...mutationOptions,
		onSuccess: async (...args) => {
			const [argData, ...argsRest] = args;
			if (invalidationOnSuccess)
				await invalidationOnSuccess(argData, ...argsRest);
			if (mutationOptions?.onSuccess) mutationOptions.onSuccess(...args);
		},
	});
}
