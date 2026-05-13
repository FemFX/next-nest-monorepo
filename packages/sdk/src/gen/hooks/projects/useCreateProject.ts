import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectMutationRequest,
	CreateProjectMutationResponse,
} from '../../types/projects/CreateProject';

type CreateProjectClient = typeof client<
	CreateProjectMutationResponse,
	Error,
	CreateProjectMutationRequest
>;
type CreateProject = {
	data: CreateProjectMutationResponse;
	error: Error;
	request: CreateProjectMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectClient>[0]>;
		return: Awaited<ReturnType<CreateProjectClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/projects
 */
export function useCreateProject(
	options: {
		mutation?: UseMutationOptions<
			CreateProject['response'],
			CreateProject['error'],
			{
				data: CreateProject['request'];
			}
		>;
		client?: CreateProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateProject');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateProject['data'],
				CreateProject['error'],
				CreateProject['request']
			>({
				method: 'post',
				url: '/api/projects',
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
