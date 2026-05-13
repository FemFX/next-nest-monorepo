import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	SetLabelsOnArchitecturalProjectMutationRequest,
	SetLabelsOnArchitecturalProjectMutationResponse,
	SetLabelsOnArchitecturalProjectPathParams,
} from '../../types/architecturalProjects/SetLabelsOnArchitecturalProject';

type SetLabelsOnArchitecturalProjectClient = typeof client<
	SetLabelsOnArchitecturalProjectMutationResponse,
	Error,
	SetLabelsOnArchitecturalProjectMutationRequest
>;
type SetLabelsOnArchitecturalProject = {
	data: SetLabelsOnArchitecturalProjectMutationResponse;
	error: Error;
	request: SetLabelsOnArchitecturalProjectMutationRequest;
	pathParams: SetLabelsOnArchitecturalProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: SetLabelsOnArchitecturalProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<SetLabelsOnArchitecturalProjectClient>[0]>;
		return: Awaited<ReturnType<SetLabelsOnArchitecturalProjectClient>>;
	};
};
/**
 * @summary Установить метки на проекте
 * @link /api/architectural-projects/:projectId/labels
 */
export function useSetLabelsOnArchitecturalProject(
	options: {
		mutation?: UseMutationOptions<
			SetLabelsOnArchitecturalProject['response'],
			SetLabelsOnArchitecturalProject['error'],
			{
				projectId: SetLabelsOnArchitecturalProjectPathParams['projectId'];
				data: SetLabelsOnArchitecturalProject['request'];
			}
		>;
		client?: SetLabelsOnArchitecturalProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useSetLabelsOnArchitecturalProject',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				SetLabelsOnArchitecturalProject['data'],
				SetLabelsOnArchitecturalProject['error'],
				SetLabelsOnArchitecturalProject['request']
			>({
				method: 'put',
				url: `/api/architectural-projects/${projectId}/labels`,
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
