import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteCommentMutationResponse,
	DeleteCommentPathParams,
} from '../../types/comments/DeleteComment';

type DeleteCommentClient = typeof client<
	DeleteCommentMutationResponse,
	Error,
	never
>;
type DeleteComment = {
	data: DeleteCommentMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteCommentPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteCommentMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteCommentClient>[0]>;
		return: Awaited<ReturnType<DeleteCommentClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/comments/:id
 */
export function useDeleteComment(
	options: {
		mutation?: UseMutationOptions<
			DeleteComment['response'],
			DeleteComment['error'],
			{
				id: DeleteCommentPathParams['id'];
			}
		>;
		client?: DeleteComment['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteComment');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteComment['data'],
				DeleteComment['error'],
				DeleteComment['request']
			>({
				method: 'delete',
				url: `/api/comments/${id}`,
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
