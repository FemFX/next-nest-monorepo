import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateContactMutationRequest,
	CreateContactMutationResponse,
} from '../../types/contacts/CreateContact';

type CreateContactClient = typeof client<
	CreateContactMutationResponse,
	Error,
	CreateContactMutationRequest
>;
type CreateContact = {
	data: CreateContactMutationResponse;
	error: Error;
	request: CreateContactMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateContactMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateContactClient>[0]>;
		return: Awaited<ReturnType<CreateContactClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/contacts
 */
export function useCreateContact(
	options: {
		mutation?: UseMutationOptions<
			CreateContact['response'],
			CreateContact['error'],
			{
				data: CreateContact['request'];
			}
		>;
		client?: CreateContact['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateContact');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateContact['data'],
				CreateContact['error'],
				CreateContact['request']
			>({
				method: 'post',
				url: '/api/contacts',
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
