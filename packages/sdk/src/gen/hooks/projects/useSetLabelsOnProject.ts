import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	SetLabelsOnProjectMutationRequest,
	SetLabelsOnProjectMutationResponse,
	SetLabelsOnProjectPathParams,
} from '../../types/projects/SetLabelsOnProject';

type SetLabelsOnProjectClient = typeof client<
	SetLabelsOnProjectMutationResponse,
	Error,
	SetLabelsOnProjectMutationRequest
>;
type SetLabelsOnProject = {
	data: SetLabelsOnProjectMutationResponse;
	error: Error;
	request: SetLabelsOnProjectMutationRequest;
	pathParams: SetLabelsOnProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: SetLabelsOnProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<SetLabelsOnProjectClient>[0]>;
		return: Awaited<ReturnType<SetLabelsOnProjectClient>>;
	};
};
/**
 * @summary Установить метки на проекте
 * @link /api/projects/:projectId/labels
 */
export function useSetLabelsOnProject(
	options: {
		mutation?: UseMutationOptions<
			SetLabelsOnProject['response'],
			SetLabelsOnProject['error'],
			{
				projectId: SetLabelsOnProjectPathParams['projectId'];
				data: SetLabelsOnProject['request'];
			}
		>;
		client?: SetLabelsOnProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useSetLabelsOnProject',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				SetLabelsOnProject['data'],
				SetLabelsOnProject['error'],
				SetLabelsOnProject['request']
			>({
				method: 'put',
				url: `/api/projects/${projectId}/labels`,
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
