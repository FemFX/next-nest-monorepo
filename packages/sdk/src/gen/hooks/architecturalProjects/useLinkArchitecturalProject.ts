import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	LinkArchitecturalProjectMutationRequest,
	LinkArchitecturalProjectMutationResponse,
	LinkArchitecturalProjectPathParams,
} from '../../types/architecturalProjects/LinkArchitecturalProject';

type LinkArchitecturalProjectClient = typeof client<
	LinkArchitecturalProjectMutationResponse,
	Error,
	LinkArchitecturalProjectMutationRequest
>;
type LinkArchitecturalProject = {
	data: LinkArchitecturalProjectMutationResponse;
	error: Error;
	request: LinkArchitecturalProjectMutationRequest;
	pathParams: LinkArchitecturalProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: LinkArchitecturalProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<LinkArchitecturalProjectClient>[0]>;
		return: Awaited<ReturnType<LinkArchitecturalProjectClient>>;
	};
};
/**
 * @summary Привязать арх. проект
 * @link /api/architectural-projects/:id/link
 */
export function useLinkArchitecturalProject(
	options: {
		mutation?: UseMutationOptions<
			LinkArchitecturalProject['response'],
			LinkArchitecturalProject['error'],
			{
				id: LinkArchitecturalProjectPathParams['id'];
				data: LinkArchitecturalProject['request'];
			}
		>;
		client?: LinkArchitecturalProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useLinkArchitecturalProject',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				LinkArchitecturalProject['data'],
				LinkArchitecturalProject['error'],
				LinkArchitecturalProject['request']
			>({
				method: 'patch',
				url: `/api/architectural-projects/${id}/link`,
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
