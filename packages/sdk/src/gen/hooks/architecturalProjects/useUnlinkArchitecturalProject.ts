import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UnlinkArchitecturalProjectMutationRequest,
	UnlinkArchitecturalProjectMutationResponse,
	UnlinkArchitecturalProjectPathParams,
} from '../../types/architecturalProjects/UnlinkArchitecturalProject';

type UnlinkArchitecturalProjectClient = typeof client<
	UnlinkArchitecturalProjectMutationResponse,
	Error,
	UnlinkArchitecturalProjectMutationRequest
>;
type UnlinkArchitecturalProject = {
	data: UnlinkArchitecturalProjectMutationResponse;
	error: Error;
	request: UnlinkArchitecturalProjectMutationRequest;
	pathParams: UnlinkArchitecturalProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: UnlinkArchitecturalProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<UnlinkArchitecturalProjectClient>[0]>;
		return: Awaited<ReturnType<UnlinkArchitecturalProjectClient>>;
	};
};
/**
 * @summary Отвязать арх. проект
 * @link /api/architectural-projects/:id/unlink
 */
export function useUnlinkArchitecturalProject(
	options: {
		mutation?: UseMutationOptions<
			UnlinkArchitecturalProject['response'],
			UnlinkArchitecturalProject['error'],
			{
				id: UnlinkArchitecturalProjectPathParams['id'];
				data: UnlinkArchitecturalProject['request'];
			}
		>;
		client?: UnlinkArchitecturalProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUnlinkArchitecturalProject',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UnlinkArchitecturalProject['data'],
				UnlinkArchitecturalProject['error'],
				UnlinkArchitecturalProject['request']
			>({
				method: 'patch',
				url: `/api/architectural-projects/${id}/unlink`,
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
