import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	RevokeSessionMutationResponse,
	RevokeSessionPathParams,
} from '../../types/sessions/RevokeSession';

type RevokeSessionClient = typeof client<
	RevokeSessionMutationResponse,
	Error,
	never
>;
type RevokeSession = {
	data: RevokeSessionMutationResponse;
	error: Error;
	request: never;
	pathParams: RevokeSessionPathParams;
	queryParams: never;
	headerParams: never;
	response: RevokeSessionMutationResponse;
	client: {
		parameters: Partial<Parameters<RevokeSessionClient>[0]>;
		return: Awaited<ReturnType<RevokeSessionClient>>;
	};
};
/**
 * @summary Отозвать сессию
 * @link /api/sessions/:id/revoke
 */
export function useRevokeSession(
	options: {
		mutation?: UseMutationOptions<
			RevokeSession['response'],
			RevokeSession['error'],
			{
				id: RevokeSessionPathParams['id'];
			}
		>;
		client?: RevokeSession['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useRevokeSession');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				RevokeSession['data'],
				RevokeSession['error'],
				RevokeSession['request']
			>({
				method: 'post',
				url: `/api/sessions/${id}/revoke`,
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
