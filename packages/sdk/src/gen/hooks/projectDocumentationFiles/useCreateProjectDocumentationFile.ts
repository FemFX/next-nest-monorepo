import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectDocumentationFileMutationRequest,
	CreateProjectDocumentationFileMutationResponse,
	CreateProjectDocumentationFilePathParams,
} from '../../types/projectDocumentationFiles/CreateProjectDocumentationFile';

type CreateProjectDocumentationFileClient = typeof client<
	CreateProjectDocumentationFileMutationResponse,
	Error,
	CreateProjectDocumentationFileMutationRequest
>;
type CreateProjectDocumentationFile = {
	data: CreateProjectDocumentationFileMutationResponse;
	error: Error;
	request: CreateProjectDocumentationFileMutationRequest;
	pathParams: CreateProjectDocumentationFilePathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectDocumentationFileMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectDocumentationFileClient>[0]>;
		return: Awaited<ReturnType<CreateProjectDocumentationFileClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/projects/:projectId/project-documentation
 */
export function useCreateProjectDocumentationFile(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectDocumentationFile['response'],
			CreateProjectDocumentationFile['error'],
			{
				projectId: CreateProjectDocumentationFilePathParams['projectId'];
				data: CreateProjectDocumentationFile['request'];
			}
		>;
		client?: CreateProjectDocumentationFile['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectDocumentationFile',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				CreateProjectDocumentationFile['data'],
				CreateProjectDocumentationFile['error'],
				CreateProjectDocumentationFile['request']
			>({
				method: 'post',
				url: `/api/projects/${projectId}/project-documentation`,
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
