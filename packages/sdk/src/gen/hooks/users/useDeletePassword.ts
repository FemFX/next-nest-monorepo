import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeletePasswordMutationResponse,
	DeletePasswordPathParams,
} from '../../types/users/DeletePassword';

type DeletePasswordClient = typeof client<
	DeletePasswordMutationResponse,
	Error,
	never
>;
type DeletePassword = {
	data: DeletePasswordMutationResponse;
	error: Error;
	request: never;
	pathParams: DeletePasswordPathParams;
	queryParams: never;
	headerParams: never;
	response: DeletePasswordMutationResponse;
	client: {
		parameters: Partial<Parameters<DeletePasswordClient>[0]>;
		return: Awaited<ReturnType<DeletePasswordClient>>;
	};
};
/**
 * @description Удаление пароля пользователя.
 * @summary Удалить пароль
 * @link /api/users/:id/password
 */
export function useDeletePassword(
	options: {
		mutation?: UseMutationOptions<
			DeletePassword['response'],
			DeletePassword['error'],
			{
				id: DeletePasswordPathParams['id'];
			}
		>;
		client?: DeletePassword['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeletePassword');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeletePassword['data'],
				DeletePassword['error'],
				DeletePassword['request']
			>({
				method: 'delete',
				url: `/api/users/${id}/password`,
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
