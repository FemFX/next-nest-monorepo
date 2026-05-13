import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateAttachmentsMutationRequest,
	CreateAttachmentsMutationResponse,
} from '../../types/attachments/CreateAttachments';

type CreateAttachmentsClient = typeof client<
	CreateAttachmentsMutationResponse,
	Error,
	CreateAttachmentsMutationRequest
>;
type CreateAttachments = {
	data: CreateAttachmentsMutationResponse;
	error: Error;
	request: CreateAttachmentsMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateAttachmentsMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateAttachmentsClient>[0]>;
		return: Awaited<ReturnType<CreateAttachmentsClient>>;
	};
};
/**
 * @summary Создать несколько
 * @link /api/attachments/bulk
 */
export function useCreateAttachments(
	options: {
		mutation?: UseMutationOptions<
			CreateAttachments['response'],
			CreateAttachments['error'],
			{
				data: CreateAttachments['request'];
			}
		>;
		client?: CreateAttachments['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateAttachments',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateAttachments['data'],
				CreateAttachments['error'],
				CreateAttachments['request']
			>({
				method: 'post',
				url: '/api/attachments/bulk',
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
