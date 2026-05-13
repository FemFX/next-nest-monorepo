import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteContactSocialNetworkMutationResponse,
	DeleteContactSocialNetworkPathParams,
} from '../../types/contactSocialNetworks/DeleteContactSocialNetwork';

type DeleteContactSocialNetworkClient = typeof client<
	DeleteContactSocialNetworkMutationResponse,
	Error,
	never
>;
type DeleteContactSocialNetwork = {
	data: DeleteContactSocialNetworkMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteContactSocialNetworkPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteContactSocialNetworkMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteContactSocialNetworkClient>[0]>;
		return: Awaited<ReturnType<DeleteContactSocialNetworkClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/contact-social-networks/:id
 */
export function useDeleteContactSocialNetwork(
	options: {
		mutation?: UseMutationOptions<
			DeleteContactSocialNetwork['response'],
			DeleteContactSocialNetwork['error'],
			{
				id: DeleteContactSocialNetworkPathParams['id'];
			}
		>;
		client?: DeleteContactSocialNetwork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteContactSocialNetwork',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteContactSocialNetwork['data'],
				DeleteContactSocialNetwork['error'],
				DeleteContactSocialNetwork['request']
			>({
				method: 'delete',
				url: `/api/contact-social-networks/${id}`,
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
