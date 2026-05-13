import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteWorkSubcontractorMutationResponse,
	DeleteWorkSubcontractorPathParams,
} from '../../types/workSubcontractors/DeleteWorkSubcontractor';

type DeleteWorkSubcontractorClient = typeof client<
	DeleteWorkSubcontractorMutationResponse,
	Error,
	never
>;
type DeleteWorkSubcontractor = {
	data: DeleteWorkSubcontractorMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteWorkSubcontractorPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteWorkSubcontractorMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteWorkSubcontractorClient>[0]>;
		return: Awaited<ReturnType<DeleteWorkSubcontractorClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/works/:workId/subcontractors/:subcontractorId
 */
export function useDeleteWorkSubcontractor(
	options: {
		mutation?: UseMutationOptions<
			DeleteWorkSubcontractor['response'],
			DeleteWorkSubcontractor['error'],
			{
				subcontractorId: DeleteWorkSubcontractorPathParams['subcontractorId'];
				workId: DeleteWorkSubcontractorPathParams['workId'];
			}
		>;
		client?: DeleteWorkSubcontractor['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteWorkSubcontractor',
	);
	return useMutation({
		mutationFn: async ({ subcontractorId, workId }) => {
			const res = await client<
				DeleteWorkSubcontractor['data'],
				DeleteWorkSubcontractor['error'],
				DeleteWorkSubcontractor['request']
			>({
				method: 'delete',
				url: `/api/works/${workId}/subcontractors/${subcontractorId}`,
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
