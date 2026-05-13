import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateResourceMutationRequest,
	CreateResourceMutationResponse,
} from '../../types/resources/CreateResource';

type CreateResourceClient = typeof client<
	CreateResourceMutationResponse,
	Error,
	CreateResourceMutationRequest
>;
type CreateResource = {
	data: CreateResourceMutationResponse;
	error: Error;
	request: CreateResourceMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateResourceMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateResourceClient>[0]>;
		return: Awaited<ReturnType<CreateResourceClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/resources
 */
export function useCreateResource(
	options: {
		mutation?: UseMutationOptions<
			CreateResource['response'],
			CreateResource['error'],
			{
				data: CreateResource['request'];
			}
		>;
		client?: CreateResource['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateResource');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateResource['data'],
				CreateResource['error'],
				CreateResource['request']
			>({
				method: 'post',
				url: '/api/resources',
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
