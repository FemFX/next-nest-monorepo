import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateContactMutationRequest,
	UpdateContactMutationResponse,
	UpdateContactPathParams,
} from '../../types/contacts/UpdateContact';

type UpdateContactClient = typeof client<
	UpdateContactMutationResponse,
	Error,
	UpdateContactMutationRequest
>;
type UpdateContact = {
	data: UpdateContactMutationResponse;
	error: Error;
	request: UpdateContactMutationRequest;
	pathParams: UpdateContactPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateContactMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateContactClient>[0]>;
		return: Awaited<ReturnType<UpdateContactClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/contacts/:id
 */
export function useUpdateContact(
	options: {
		mutation?: UseMutationOptions<
			UpdateContact['response'],
			UpdateContact['error'],
			{
				id: UpdateContactPathParams['id'];
				data?: UpdateContact['request'];
			}
		>;
		client?: UpdateContact['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateContact');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateContact['data'],
				UpdateContact['error'],
				UpdateContact['request']
			>({
				method: 'patch',
				url: `/api/contacts/${id}`,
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
