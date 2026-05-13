import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateWorkResourceMutationRequest,
	CreateWorkResourceMutationResponse,
	CreateWorkResourcePathParams,
} from '../../types/workResources/CreateWorkResource';

type CreateWorkResourceClient = typeof client<
	CreateWorkResourceMutationResponse,
	Error,
	CreateWorkResourceMutationRequest
>;
type CreateWorkResource = {
	data: CreateWorkResourceMutationResponse;
	error: Error;
	request: CreateWorkResourceMutationRequest;
	pathParams: CreateWorkResourcePathParams;
	queryParams: never;
	headerParams: never;
	response: CreateWorkResourceMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateWorkResourceClient>[0]>;
		return: Awaited<ReturnType<CreateWorkResourceClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/works/:workId/resources
 */
export function useCreateWorkResource(
	options: {
		mutation?: UseMutationOptions<
			CreateWorkResource['response'],
			CreateWorkResource['error'],
			{
				workId: CreateWorkResourcePathParams['workId'];
				data: CreateWorkResource['request'];
			}
		>;
		client?: CreateWorkResource['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateWorkResource',
	);
	return useMutation({
		mutationFn: async ({ workId, data }) => {
			const res = await client<
				CreateWorkResource['data'],
				CreateWorkResource['error'],
				CreateWorkResource['request']
			>({
				method: 'post',
				url: `/api/works/${workId}/resources`,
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
