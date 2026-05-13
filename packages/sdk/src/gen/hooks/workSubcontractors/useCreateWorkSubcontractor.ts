import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateWorkSubcontractorMutationRequest,
	CreateWorkSubcontractorMutationResponse,
	CreateWorkSubcontractorPathParams,
} from '../../types/workSubcontractors/CreateWorkSubcontractor';

type CreateWorkSubcontractorClient = typeof client<
	CreateWorkSubcontractorMutationResponse,
	Error,
	CreateWorkSubcontractorMutationRequest
>;
type CreateWorkSubcontractor = {
	data: CreateWorkSubcontractorMutationResponse;
	error: Error;
	request: CreateWorkSubcontractorMutationRequest;
	pathParams: CreateWorkSubcontractorPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateWorkSubcontractorMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateWorkSubcontractorClient>[0]>;
		return: Awaited<ReturnType<CreateWorkSubcontractorClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/works/:workId/subcontractors
 */
export function useCreateWorkSubcontractor(
	options: {
		mutation?: UseMutationOptions<
			CreateWorkSubcontractor['response'],
			CreateWorkSubcontractor['error'],
			{
				workId: CreateWorkSubcontractorPathParams['workId'];
				data: CreateWorkSubcontractor['request'];
			}
		>;
		client?: CreateWorkSubcontractor['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateWorkSubcontractor',
	);
	return useMutation({
		mutationFn: async ({ workId, data }) => {
			const res = await client<
				CreateWorkSubcontractor['data'],
				CreateWorkSubcontractor['error'],
				CreateWorkSubcontractor['request']
			>({
				method: 'post',
				url: `/api/works/${workId}/subcontractors`,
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
