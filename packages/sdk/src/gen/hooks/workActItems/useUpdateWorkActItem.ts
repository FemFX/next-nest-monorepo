import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateWorkActItemMutationRequest,
	UpdateWorkActItemMutationResponse,
	UpdateWorkActItemPathParams,
} from '../../types/workActItems/UpdateWorkActItem';

type UpdateWorkActItemClient = typeof client<
	UpdateWorkActItemMutationResponse,
	Error,
	UpdateWorkActItemMutationRequest
>;
type UpdateWorkActItem = {
	data: UpdateWorkActItemMutationResponse;
	error: Error;
	request: UpdateWorkActItemMutationRequest;
	pathParams: UpdateWorkActItemPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateWorkActItemMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateWorkActItemClient>[0]>;
		return: Awaited<ReturnType<UpdateWorkActItemClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/work-act-items/:id
 */
export function useUpdateWorkActItem(
	options: {
		mutation?: UseMutationOptions<
			UpdateWorkActItem['response'],
			UpdateWorkActItem['error'],
			{
				id: UpdateWorkActItemPathParams['id'];
				data?: UpdateWorkActItem['request'];
			}
		>;
		client?: UpdateWorkActItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateWorkActItem',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateWorkActItem['data'],
				UpdateWorkActItem['error'],
				UpdateWorkActItem['request']
			>({
				method: 'patch',
				url: `/api/work-act-items/${id}`,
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
