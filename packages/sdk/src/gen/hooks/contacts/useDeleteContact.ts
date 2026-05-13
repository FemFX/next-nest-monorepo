import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteContactMutationResponse,
	DeleteContactPathParams,
} from '../../types/contacts/DeleteContact';

type DeleteContactClient = typeof client<
	DeleteContactMutationResponse,
	Error,
	never
>;
type DeleteContact = {
	data: DeleteContactMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteContactPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteContactMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteContactClient>[0]>;
		return: Awaited<ReturnType<DeleteContactClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/contacts/:id
 */
export function useDeleteContact(
	options: {
		mutation?: UseMutationOptions<
			DeleteContact['response'],
			DeleteContact['error'],
			{
				id: DeleteContactPathParams['id'];
			}
		>;
		client?: DeleteContact['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteContact');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteContact['data'],
				DeleteContact['error'],
				DeleteContact['request']
			>({
				method: 'delete',
				url: `/api/contacts/${id}`,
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
