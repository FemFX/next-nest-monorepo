import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateWorkMutationRequest,
	CreateWorkMutationResponse,
} from '../../types/works/CreateWork';

type CreateWorkClient = typeof client<
	CreateWorkMutationResponse,
	Error,
	CreateWorkMutationRequest
>;
type CreateWork = {
	data: CreateWorkMutationResponse;
	error: Error;
	request: CreateWorkMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateWorkMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateWorkClient>[0]>;
		return: Awaited<ReturnType<CreateWorkClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/works
 */
export function useCreateWork(
	options: {
		mutation?: UseMutationOptions<
			CreateWork['response'],
			CreateWork['error'],
			{
				data: CreateWork['request'];
			}
		>;
		client?: CreateWork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateWork');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateWork['data'],
				CreateWork['error'],
				CreateWork['request']
			>({
				method: 'post',
				url: '/api/works',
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
