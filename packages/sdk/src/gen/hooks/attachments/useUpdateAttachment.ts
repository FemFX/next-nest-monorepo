import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateAttachmentMutationRequest,
	UpdateAttachmentMutationResponse,
	UpdateAttachmentPathParams,
} from '../../types/attachments/UpdateAttachment';

type UpdateAttachmentClient = typeof client<
	UpdateAttachmentMutationResponse,
	Error,
	UpdateAttachmentMutationRequest
>;
type UpdateAttachment = {
	data: UpdateAttachmentMutationResponse;
	error: Error;
	request: UpdateAttachmentMutationRequest;
	pathParams: UpdateAttachmentPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateAttachmentMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateAttachmentClient>[0]>;
		return: Awaited<ReturnType<UpdateAttachmentClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/attachments/:id
 */
export function useUpdateAttachment(
	options: {
		mutation?: UseMutationOptions<
			UpdateAttachment['response'],
			UpdateAttachment['error'],
			{
				id: UpdateAttachmentPathParams['id'];
				data?: UpdateAttachment['request'];
			}
		>;
		client?: UpdateAttachment['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateAttachment',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateAttachment['data'],
				UpdateAttachment['error'],
				UpdateAttachment['request']
			>({
				method: 'patch',
				url: `/api/attachments/${id}`,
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
