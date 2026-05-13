import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderProjectStagesMutationRequest,
	ReorderProjectStagesMutationResponse,
} from '../../types/projectsStages/ReorderProjectStages';

type ReorderProjectStagesClient = typeof client<
	ReorderProjectStagesMutationResponse,
	Error,
	ReorderProjectStagesMutationRequest
>;
type ReorderProjectStages = {
	data: ReorderProjectStagesMutationResponse;
	error: Error;
	request: ReorderProjectStagesMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: ReorderProjectStagesMutationResponse;
	client: {
		parameters: Partial<Parameters<ReorderProjectStagesClient>[0]>;
		return: Awaited<ReturnType<ReorderProjectStagesClient>>;
	};
};
/**
 * @summary Сортировать
 * @link /api/project-stages/reorder
 */
export function useReorderProjectStages(
	options: {
		mutation?: UseMutationOptions<
			ReorderProjectStages['response'],
			ReorderProjectStages['error'],
			{
				data: ReorderProjectStages['request'];
			}
		>;
		client?: ReorderProjectStages['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useReorderProjectStages',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				ReorderProjectStages['data'],
				ReorderProjectStages['error'],
				ReorderProjectStages['request']
			>({
				method: 'patch',
				url: '/api/project-stages/reorder',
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
