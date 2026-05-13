import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateStageMutationRequest,
	CreateStageMutationResponse,
} from '../../types/stages/CreateStage';

type CreateStageClient = typeof client<
	CreateStageMutationResponse,
	Error,
	CreateStageMutationRequest
>;
type CreateStage = {
	data: CreateStageMutationResponse;
	error: Error;
	request: CreateStageMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateStageMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateStageClient>[0]>;
		return: Awaited<ReturnType<CreateStageClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/stages
 */
export function useCreateStage(
	options: {
		mutation?: UseMutationOptions<
			CreateStage['response'],
			CreateStage['error'],
			{
				data: CreateStage['request'];
			}
		>;
		client?: CreateStage['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateStage');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateStage['data'],
				CreateStage['error'],
				CreateStage['request']
			>({
				method: 'post',
				url: '/api/stages',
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
