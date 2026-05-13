import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateTaskFromCommentMutationRequest,
	CreateTaskFromCommentMutationResponse,
	CreateTaskFromCommentPathParams,
} from '../../types/tasks/CreateTaskFromComment';

type CreateTaskFromCommentClient = typeof client<
	CreateTaskFromCommentMutationResponse,
	Error,
	CreateTaskFromCommentMutationRequest
>;
type CreateTaskFromComment = {
	data: CreateTaskFromCommentMutationResponse;
	error: Error;
	request: CreateTaskFromCommentMutationRequest;
	pathParams: CreateTaskFromCommentPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateTaskFromCommentMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateTaskFromCommentClient>[0]>;
		return: Awaited<ReturnType<CreateTaskFromCommentClient>>;
	};
};
/**
 * @summary Создать из комментария
 * @link /api/tasks/from-comment/:commentId
 */
export function useCreateTaskFromComment(
	options: {
		mutation?: UseMutationOptions<
			CreateTaskFromComment['response'],
			CreateTaskFromComment['error'],
			{
				commentId: CreateTaskFromCommentPathParams['commentId'];
				data: CreateTaskFromComment['request'];
			}
		>;
		client?: CreateTaskFromComment['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateTaskFromComment',
	);
	return useMutation({
		mutationFn: async ({ commentId, data }) => {
			const res = await client<
				CreateTaskFromComment['data'],
				CreateTaskFromComment['error'],
				CreateTaskFromComment['request']
			>({
				method: 'post',
				url: `/api/tasks/from-comment/${commentId}`,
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
