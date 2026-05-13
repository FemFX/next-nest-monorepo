import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteAttachmentMutationResponse,
	DeleteAttachmentPathParams,
} from '../../types/attachments/DeleteAttachment';

type DeleteAttachmentClient = typeof client<
	DeleteAttachmentMutationResponse,
	Error,
	never
>;
type DeleteAttachment = {
	data: DeleteAttachmentMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteAttachmentPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteAttachmentMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteAttachmentClient>[0]>;
		return: Awaited<ReturnType<DeleteAttachmentClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/attachments/:id
 */
export function useDeleteAttachment(
	options: {
		mutation?: UseMutationOptions<
			DeleteAttachment['response'],
			DeleteAttachment['error'],
			{
				id: DeleteAttachmentPathParams['id'];
			}
		>;
		client?: DeleteAttachment['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteAttachment',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteAttachment['data'],
				DeleteAttachment['error'],
				DeleteAttachment['request']
			>({
				method: 'delete',
				url: `/api/attachments/${id}`,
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
