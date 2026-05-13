import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteStageWorkMutationResponse,
	DeleteStageWorkPathParams,
} from '../../types/stageWorks/DeleteStageWork';

type DeleteStageWorkClient = typeof client<
	DeleteStageWorkMutationResponse,
	Error,
	never
>;
type DeleteStageWork = {
	data: DeleteStageWorkMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteStageWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteStageWorkMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteStageWorkClient>[0]>;
		return: Awaited<ReturnType<DeleteStageWorkClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/stages/:stageId/works/:workId
 */
export function useDeleteStageWork(
	options: {
		mutation?: UseMutationOptions<
			DeleteStageWork['response'],
			DeleteStageWork['error'],
			{
				workId: DeleteStageWorkPathParams['workId'];
				stageId: DeleteStageWorkPathParams['stageId'];
			}
		>;
		client?: DeleteStageWork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useDeleteStageWork');
	return useMutation({
		mutationFn: async ({ workId, stageId }) => {
			const res = await client<
				DeleteStageWork['data'],
				DeleteStageWork['error'],
				DeleteStageWork['request']
			>({
				method: 'delete',
				url: `/api/stages/${stageId}/works/${workId}`,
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
