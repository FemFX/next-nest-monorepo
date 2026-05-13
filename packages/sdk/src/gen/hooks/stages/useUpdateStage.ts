import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateStageMutationRequest,
	UpdateStageMutationResponse,
	UpdateStagePathParams,
} from '../../types/stages/UpdateStage';

type UpdateStageClient = typeof client<
	UpdateStageMutationResponse,
	Error,
	UpdateStageMutationRequest
>;
type UpdateStage = {
	data: UpdateStageMutationResponse;
	error: Error;
	request: UpdateStageMutationRequest;
	pathParams: UpdateStagePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateStageMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateStageClient>[0]>;
		return: Awaited<ReturnType<UpdateStageClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/stages/:id
 */
export function useUpdateStage(
	options: {
		mutation?: UseMutationOptions<
			UpdateStage['response'],
			UpdateStage['error'],
			{
				id: UpdateStagePathParams['id'];
				data?: UpdateStage['request'];
			}
		>;
		client?: UpdateStage['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateStage');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateStage['data'],
				UpdateStage['error'],
				UpdateStage['request']
			>({
				method: 'patch',
				url: `/api/stages/${id}`,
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
