import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateStageWorkMutationRequest,
	CreateStageWorkMutationResponse,
	CreateStageWorkPathParams,
} from '../../types/stageWorks/CreateStageWork';

type CreateStageWorkClient = typeof client<
	CreateStageWorkMutationResponse,
	Error,
	CreateStageWorkMutationRequest
>;
type CreateStageWork = {
	data: CreateStageWorkMutationResponse;
	error: Error;
	request: CreateStageWorkMutationRequest;
	pathParams: CreateStageWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateStageWorkMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateStageWorkClient>[0]>;
		return: Awaited<ReturnType<CreateStageWorkClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/stages/:stageId/works
 */
export function useCreateStageWork(
	options: {
		mutation?: UseMutationOptions<
			CreateStageWork['response'],
			CreateStageWork['error'],
			{
				stageId: CreateStageWorkPathParams['stageId'];
				data: CreateStageWork['request'];
			}
		>;
		client?: CreateStageWork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useCreateStageWork');
	return useMutation({
		mutationFn: async ({ stageId, data }) => {
			const res = await client<
				CreateStageWork['data'],
				CreateStageWork['error'],
				CreateStageWork['request']
			>({
				method: 'post',
				url: `/api/stages/${stageId}/works`,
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
