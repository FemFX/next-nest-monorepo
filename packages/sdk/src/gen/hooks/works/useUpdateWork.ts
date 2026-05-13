import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateWorkMutationRequest,
	UpdateWorkMutationResponse,
	UpdateWorkPathParams,
} from '../../types/works/UpdateWork';

type UpdateWorkClient = typeof client<
	UpdateWorkMutationResponse,
	Error,
	UpdateWorkMutationRequest
>;
type UpdateWork = {
	data: UpdateWorkMutationResponse;
	error: Error;
	request: UpdateWorkMutationRequest;
	pathParams: UpdateWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateWorkMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateWorkClient>[0]>;
		return: Awaited<ReturnType<UpdateWorkClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/works/:id
 */
export function useUpdateWork(
	options: {
		mutation?: UseMutationOptions<
			UpdateWork['response'],
			UpdateWork['error'],
			{
				id: UpdateWorkPathParams['id'];
				data?: UpdateWork['request'];
			}
		>;
		client?: UpdateWork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateWork');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateWork['data'],
				UpdateWork['error'],
				UpdateWork['request']
			>({
				method: 'patch',
				url: `/api/works/${id}`,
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
