import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteStageMutationResponse,
	DeleteStagePathParams,
} from '../../types/stages/DeleteStage';

type DeleteStageClient = typeof client<
	DeleteStageMutationResponse,
	Error,
	never
>;
type DeleteStage = {
	data: DeleteStageMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteStagePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteStageMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteStageClient>[0]>;
		return: Awaited<ReturnType<DeleteStageClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/stages/:id
 */
export function useDeleteStage(
	options: {
		mutation?: UseMutationOptions<
			DeleteStage['response'],
			DeleteStage['error'],
			{
				id: DeleteStagePathParams['id'];
			}
		>;
		client?: DeleteStage['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteStage');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteStage['data'],
				DeleteStage['error'],
				DeleteStage['request']
			>({
				method: 'delete',
				url: `/api/stages/${id}`,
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
