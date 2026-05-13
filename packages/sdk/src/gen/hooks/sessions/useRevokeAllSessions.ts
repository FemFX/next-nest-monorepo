import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type { RevokeAllSessionsMutationResponse } from '../../types/sessions/RevokeAllSessions';

type RevokeAllSessionsClient = typeof client<
	RevokeAllSessionsMutationResponse,
	Error,
	never
>;
type RevokeAllSessions = {
	data: RevokeAllSessionsMutationResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: RevokeAllSessionsMutationResponse;
	client: {
		parameters: Partial<Parameters<RevokeAllSessionsClient>[0]>;
		return: Awaited<ReturnType<RevokeAllSessionsClient>>;
	};
};
/**
 * @summary Отозвать все, кроме текущей
 * @link /api/sessions/revoke-all
 */
export function useRevokeAllSessions(
	options: {
		mutation?: UseMutationOptions<
			RevokeAllSessions['response'],
			RevokeAllSessions['error']
		>;
		client?: RevokeAllSessions['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useRevokeAllSessions',
	);
	return useMutation({
		mutationFn: async () => {
			const res = await client<
				RevokeAllSessions['data'],
				RevokeAllSessions['error'],
				void
			>({
				method: 'post',
				url: '/api/sessions/revoke-all',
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
