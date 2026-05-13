import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateWorkSubcontractorMutationRequest,
	UpdateWorkSubcontractorMutationResponse,
	UpdateWorkSubcontractorPathParams,
} from '../../types/workSubcontractors/UpdateWorkSubcontractor';

type UpdateWorkSubcontractorClient = typeof client<
	UpdateWorkSubcontractorMutationResponse,
	Error,
	UpdateWorkSubcontractorMutationRequest
>;
type UpdateWorkSubcontractor = {
	data: UpdateWorkSubcontractorMutationResponse;
	error: Error;
	request: UpdateWorkSubcontractorMutationRequest;
	pathParams: UpdateWorkSubcontractorPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateWorkSubcontractorMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateWorkSubcontractorClient>[0]>;
		return: Awaited<ReturnType<UpdateWorkSubcontractorClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/works/:workId/subcontractors/:subcontractorId
 */
export function useUpdateWorkSubcontractor(
	options: {
		mutation?: UseMutationOptions<
			UpdateWorkSubcontractor['response'],
			UpdateWorkSubcontractor['error'],
			{
				subcontractorId: UpdateWorkSubcontractorPathParams['subcontractorId'];
				workId: UpdateWorkSubcontractorPathParams['workId'];
				data?: UpdateWorkSubcontractor['request'];
			}
		>;
		client?: UpdateWorkSubcontractor['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateWorkSubcontractor',
	);
	return useMutation({
		mutationFn: async ({ subcontractorId, workId, data }) => {
			const res = await client<
				UpdateWorkSubcontractor['data'],
				UpdateWorkSubcontractor['error'],
				UpdateWorkSubcontractor['request']
			>({
				method: 'patch',
				url: `/api/works/${workId}/subcontractors/${subcontractorId}`,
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
