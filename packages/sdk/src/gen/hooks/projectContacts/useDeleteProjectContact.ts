import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectContactMutationResponse,
	DeleteProjectContactPathParams,
} from '../../types/projectContacts/DeleteProjectContact';

type DeleteProjectContactClient = typeof client<
	DeleteProjectContactMutationResponse,
	Error,
	never
>;
type DeleteProjectContact = {
	data: DeleteProjectContactMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectContactPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectContactMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectContactClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectContactClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/projects/:projectId/contacts/:contactId
 */
export function useDeleteProjectContact(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectContact['response'],
			DeleteProjectContact['error'],
			{
				contactId: DeleteProjectContactPathParams['contactId'];
				projectId: DeleteProjectContactPathParams['projectId'];
			}
		>;
		client?: DeleteProjectContact['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectContact',
	);
	return useMutation({
		mutationFn: async ({ contactId, projectId }) => {
			const res = await client<
				DeleteProjectContact['data'],
				DeleteProjectContact['error'],
				DeleteProjectContact['request']
			>({
				method: 'delete',
				url: `/api/projects/${projectId}/contacts/${contactId}`,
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
