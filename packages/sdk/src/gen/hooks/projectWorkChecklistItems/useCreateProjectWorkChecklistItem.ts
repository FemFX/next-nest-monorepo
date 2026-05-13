import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectWorkChecklistItemMutationRequest,
	CreateProjectWorkChecklistItemMutationResponse,
	CreateProjectWorkChecklistItemPathParams,
} from '../../types/projectWorkChecklistItems/CreateProjectWorkChecklistItem';

type CreateProjectWorkChecklistItemClient = typeof client<
	CreateProjectWorkChecklistItemMutationResponse,
	Error,
	CreateProjectWorkChecklistItemMutationRequest
>;
type CreateProjectWorkChecklistItem = {
	data: CreateProjectWorkChecklistItemMutationResponse;
	error: Error;
	request: CreateProjectWorkChecklistItemMutationRequest;
	pathParams: CreateProjectWorkChecklistItemPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectWorkChecklistItemMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectWorkChecklistItemClient>[0]>;
		return: Awaited<ReturnType<CreateProjectWorkChecklistItemClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/project-works/:workId/checklist-items
 */
export function useCreateProjectWorkChecklistItem(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectWorkChecklistItem['response'],
			CreateProjectWorkChecklistItem['error'],
			{
				workId: CreateProjectWorkChecklistItemPathParams['workId'];
				data: CreateProjectWorkChecklistItem['request'];
			}
		>;
		client?: CreateProjectWorkChecklistItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectWorkChecklistItem',
	);
	return useMutation({
		mutationFn: async ({ workId, data }) => {
			const res = await client<
				CreateProjectWorkChecklistItem['data'],
				CreateProjectWorkChecklistItem['error'],
				CreateProjectWorkChecklistItem['request']
			>({
				method: 'post',
				url: `/api/project-works/${workId}/checklist-items`,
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
