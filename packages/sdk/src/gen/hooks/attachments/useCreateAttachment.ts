import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateAttachmentMutationRequest,
	CreateAttachmentMutationResponse,
} from '../../types/attachments/CreateAttachment';

type CreateAttachmentClient = typeof client<
	CreateAttachmentMutationResponse,
	Error,
	CreateAttachmentMutationRequest
>;
type CreateAttachment = {
	data: CreateAttachmentMutationResponse;
	error: Error;
	request: CreateAttachmentMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateAttachmentMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateAttachmentClient>[0]>;
		return: Awaited<ReturnType<CreateAttachmentClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/attachments
 */
export function useCreateAttachment(
	options: {
		mutation?: UseMutationOptions<
			CreateAttachment['response'],
			CreateAttachment['error'],
			{
				data: CreateAttachment['request'];
			}
		>;
		client?: CreateAttachment['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateAttachment',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateAttachment['data'],
				CreateAttachment['error'],
				CreateAttachment['request']
			>({
				method: 'post',
				url: '/api/attachments',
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
