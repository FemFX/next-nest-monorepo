import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectDocumentationFileMutationRequest,
	UpdateProjectDocumentationFileMutationResponse,
	UpdateProjectDocumentationFilePathParams,
} from '../../types/projectDocumentationFiles/UpdateProjectDocumentationFile';

type UpdateProjectDocumentationFileClient = typeof client<
	UpdateProjectDocumentationFileMutationResponse,
	Error,
	UpdateProjectDocumentationFileMutationRequest
>;
type UpdateProjectDocumentationFile = {
	data: UpdateProjectDocumentationFileMutationResponse;
	error: Error;
	request: UpdateProjectDocumentationFileMutationRequest;
	pathParams: UpdateProjectDocumentationFilePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectDocumentationFileMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectDocumentationFileClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectDocumentationFileClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-documentation/:id
 */
export function useUpdateProjectDocumentationFile(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectDocumentationFile['response'],
			UpdateProjectDocumentationFile['error'],
			{
				id: UpdateProjectDocumentationFilePathParams['id'];
				data?: UpdateProjectDocumentationFile['request'];
			}
		>;
		client?: UpdateProjectDocumentationFile['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectDocumentationFile',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectDocumentationFile['data'],
				UpdateProjectDocumentationFile['error'],
				UpdateProjectDocumentationFile['request']
			>({
				method: 'patch',
				url: `/api/project-documentation/${id}`,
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
