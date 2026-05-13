import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateArchitecturalProjectMutationRequest,
	CreateArchitecturalProjectMutationResponse,
} from '../../types/architecturalProjects/CreateArchitecturalProject';

type CreateArchitecturalProjectClient = typeof client<
	CreateArchitecturalProjectMutationResponse,
	Error,
	CreateArchitecturalProjectMutationRequest
>;
type CreateArchitecturalProject = {
	data: CreateArchitecturalProjectMutationResponse;
	error: Error;
	request: CreateArchitecturalProjectMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateArchitecturalProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateArchitecturalProjectClient>[0]>;
		return: Awaited<ReturnType<CreateArchitecturalProjectClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/architectural-projects
 */
export function useCreateArchitecturalProject(
	options: {
		mutation?: UseMutationOptions<
			CreateArchitecturalProject['response'],
			CreateArchitecturalProject['error'],
			{
				data: CreateArchitecturalProject['request'];
			}
		>;
		client?: CreateArchitecturalProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateArchitecturalProject',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateArchitecturalProject['data'],
				CreateArchitecturalProject['error'],
				CreateArchitecturalProject['request']
			>({
				method: 'post',
				url: '/api/architectural-projects',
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
