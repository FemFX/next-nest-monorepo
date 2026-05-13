import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateResourceMutationRequest,
	UpdateResourceMutationResponse,
	UpdateResourcePathParams,
} from '../../types/resources/UpdateResource';

type UpdateResourceClient = typeof client<
	UpdateResourceMutationResponse,
	Error,
	UpdateResourceMutationRequest
>;
type UpdateResource = {
	data: UpdateResourceMutationResponse;
	error: Error;
	request: UpdateResourceMutationRequest;
	pathParams: UpdateResourcePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateResourceMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateResourceClient>[0]>;
		return: Awaited<ReturnType<UpdateResourceClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/resources/:id
 */
export function useUpdateResource(
	options: {
		mutation?: UseMutationOptions<
			UpdateResource['response'],
			UpdateResource['error'],
			{
				id: UpdateResourcePathParams['id'];
				data?: UpdateResource['request'];
			}
		>;
		client?: UpdateResource['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateResource');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateResource['data'],
				UpdateResource['error'],
				UpdateResource['request']
			>({
				method: 'patch',
				url: `/api/resources/${id}`,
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
