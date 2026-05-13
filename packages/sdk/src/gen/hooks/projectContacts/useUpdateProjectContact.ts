import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectContactMutationRequest,
	UpdateProjectContactMutationResponse,
	UpdateProjectContactPathParams,
} from '../../types/projectContacts/UpdateProjectContact';

type UpdateProjectContactClient = typeof client<
	UpdateProjectContactMutationResponse,
	Error,
	UpdateProjectContactMutationRequest
>;
type UpdateProjectContact = {
	data: UpdateProjectContactMutationResponse;
	error: Error;
	request: UpdateProjectContactMutationRequest;
	pathParams: UpdateProjectContactPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectContactMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectContactClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectContactClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/projects/:projectId/contacts/:contactId
 */
export function useUpdateProjectContact(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectContact['response'],
			UpdateProjectContact['error'],
			{
				contactId: UpdateProjectContactPathParams['contactId'];
				projectId: UpdateProjectContactPathParams['projectId'];
				data?: UpdateProjectContact['request'];
			}
		>;
		client?: UpdateProjectContact['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectContact',
	);
	return useMutation({
		mutationFn: async ({ contactId, projectId, data }) => {
			const res = await client<
				UpdateProjectContact['data'],
				UpdateProjectContact['error'],
				UpdateProjectContact['request']
			>({
				method: 'patch',
				url: `/api/projects/${projectId}/contacts/${contactId}`,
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
