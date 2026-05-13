import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectDocumentationFileMutationResponse,
	DeleteProjectDocumentationFilePathParams,
} from '../../types/projectDocumentationFiles/DeleteProjectDocumentationFile';

type DeleteProjectDocumentationFileClient = typeof client<
	DeleteProjectDocumentationFileMutationResponse,
	Error,
	never
>;
type DeleteProjectDocumentationFile = {
	data: DeleteProjectDocumentationFileMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectDocumentationFilePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectDocumentationFileMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectDocumentationFileClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectDocumentationFileClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-documentation/:id
 */
export function useDeleteProjectDocumentationFile(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectDocumentationFile['response'],
			DeleteProjectDocumentationFile['error'],
			{
				id: DeleteProjectDocumentationFilePathParams['id'];
			}
		>;
		client?: DeleteProjectDocumentationFile['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectDocumentationFile',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectDocumentationFile['data'],
				DeleteProjectDocumentationFile['error'],
				DeleteProjectDocumentationFile['request']
			>({
				method: 'delete',
				url: `/api/project-documentation/${id}`,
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
