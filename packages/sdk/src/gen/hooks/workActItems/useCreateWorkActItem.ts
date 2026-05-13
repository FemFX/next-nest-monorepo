import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateWorkActItemMutationRequest,
	CreateWorkActItemMutationResponse,
	CreateWorkActItemPathParams,
} from '../../types/workActItems/CreateWorkActItem';

type CreateWorkActItemClient = typeof client<
	CreateWorkActItemMutationResponse,
	Error,
	CreateWorkActItemMutationRequest
>;
type CreateWorkActItem = {
	data: CreateWorkActItemMutationResponse;
	error: Error;
	request: CreateWorkActItemMutationRequest;
	pathParams: CreateWorkActItemPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateWorkActItemMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateWorkActItemClient>[0]>;
		return: Awaited<ReturnType<CreateWorkActItemClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/work-acts/:id/items
 */
export function useCreateWorkActItem(
	options: {
		mutation?: UseMutationOptions<
			CreateWorkActItem['response'],
			CreateWorkActItem['error'],
			{
				id: CreateWorkActItemPathParams['id'];
				data: CreateWorkActItem['request'];
			}
		>;
		client?: CreateWorkActItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateWorkActItem',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				CreateWorkActItem['data'],
				CreateWorkActItem['error'],
				CreateWorkActItem['request']
			>({
				method: 'post',
				url: `/api/work-acts/${id}/items`,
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
