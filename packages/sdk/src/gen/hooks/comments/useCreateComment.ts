import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateCommentMutationRequest,
	CreateCommentMutationResponse,
} from '../../types/comments/CreateComment';

type CreateCommentClient = typeof client<
	CreateCommentMutationResponse,
	Error,
	CreateCommentMutationRequest
>;
type CreateComment = {
	data: CreateCommentMutationResponse;
	error: Error;
	request: CreateCommentMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateCommentMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateCommentClient>[0]>;
		return: Awaited<ReturnType<CreateCommentClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/comments
 */
export function useCreateComment(
	options: {
		mutation?: UseMutationOptions<
			CreateComment['response'],
			CreateComment['error'],
			{
				data: CreateComment['request'];
			}
		>;
		client?: CreateComment['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateComment');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateComment['data'],
				CreateComment['error'],
				CreateComment['request']
			>({
				method: 'post',
				url: '/api/comments',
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
