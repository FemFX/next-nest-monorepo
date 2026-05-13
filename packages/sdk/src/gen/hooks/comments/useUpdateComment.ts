import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateCommentMutationRequest,
	UpdateCommentMutationResponse,
	UpdateCommentPathParams,
} from '../../types/comments/UpdateComment';

type UpdateCommentClient = typeof client<
	UpdateCommentMutationResponse,
	Error,
	UpdateCommentMutationRequest
>;
type UpdateComment = {
	data: UpdateCommentMutationResponse;
	error: Error;
	request: UpdateCommentMutationRequest;
	pathParams: UpdateCommentPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateCommentMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateCommentClient>[0]>;
		return: Awaited<ReturnType<UpdateCommentClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/comments/:id
 */
export function useUpdateComment(
	options: {
		mutation?: UseMutationOptions<
			UpdateComment['response'],
			UpdateComment['error'],
			{
				id: UpdateCommentPathParams['id'];
				data?: UpdateComment['request'];
			}
		>;
		client?: UpdateComment['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateComment');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateComment['data'],
				UpdateComment['error'],
				UpdateComment['request']
			>({
				method: 'patch',
				url: `/api/comments/${id}`,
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
