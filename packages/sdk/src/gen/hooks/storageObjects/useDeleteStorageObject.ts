import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteStorageObjectMutationResponse,
	DeleteStorageObjectPathParams,
} from '../../types/storageObjects/DeleteStorageObject';

type DeleteStorageObjectClient = typeof client<
	DeleteStorageObjectMutationResponse,
	Error,
	never
>;
type DeleteStorageObject = {
	data: DeleteStorageObjectMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteStorageObjectPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteStorageObjectMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteStorageObjectClient>[0]>;
		return: Awaited<ReturnType<DeleteStorageObjectClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/storage/objects/:id
 */
export function useDeleteStorageObject(
	options: {
		mutation?: UseMutationOptions<
			DeleteStorageObject['response'],
			DeleteStorageObject['error'],
			{
				id: DeleteStorageObjectPathParams['id'];
			}
		>;
		client?: DeleteStorageObject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteStorageObject',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteStorageObject['data'],
				DeleteStorageObject['error'],
				DeleteStorageObject['request']
			>({
				method: 'delete',
				url: `/api/storage/objects/${id}`,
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
