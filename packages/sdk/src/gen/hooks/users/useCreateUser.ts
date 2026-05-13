import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateUserMutationRequest,
	CreateUserMutationResponse,
} from '../../types/users/CreateUser';

type CreateUserClient = typeof client<
	CreateUserMutationResponse,
	Error,
	CreateUserMutationRequest
>;
type CreateUser = {
	data: CreateUserMutationResponse;
	error: Error;
	request: CreateUserMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateUserMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateUserClient>[0]>;
		return: Awaited<ReturnType<CreateUserClient>>;
	};
};
/**
 * @description Создание нового пользователя.
 * @summary Создать
 * @link /api/users
 */
export function useCreateUser(
	options: {
		mutation?: UseMutationOptions<
			CreateUser['response'],
			CreateUser['error'],
			{
				data: CreateUser['request'];
			}
		>;
		client?: CreateUser['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateUser');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateUser['data'],
				CreateUser['error'],
				CreateUser['request']
			>({
				method: 'post',
				url: '/api/users',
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
