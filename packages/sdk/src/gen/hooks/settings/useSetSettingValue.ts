import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	SetSettingValueMutationRequest,
	SetSettingValueMutationResponse,
	SetSettingValuePathParams,
} from '../../types/settings/SetSettingValue';

type SetSettingValueClient = typeof client<
	SetSettingValueMutationResponse,
	Error,
	SetSettingValueMutationRequest
>;
type SetSettingValue = {
	data: SetSettingValueMutationResponse;
	error: Error;
	request: SetSettingValueMutationRequest;
	pathParams: SetSettingValuePathParams;
	queryParams: never;
	headerParams: never;
	response: SetSettingValueMutationResponse;
	client: {
		parameters: Partial<Parameters<SetSettingValueClient>[0]>;
		return: Awaited<ReturnType<SetSettingValueClient>>;
	};
};
/**
 * @summary Установить значение
 * @link /api/settings/:key
 */
export function useSetSettingValue(
	options: {
		mutation?: UseMutationOptions<
			SetSettingValue['response'],
			SetSettingValue['error'],
			{
				key: SetSettingValuePathParams['key'];
				data?: SetSettingValue['request'];
			}
		>;
		client?: SetSettingValue['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useSetSettingValue');
	return useMutation({
		mutationFn: async ({ key, data }) => {
			const res = await client<
				SetSettingValue['data'],
				SetSettingValue['error'],
				SetSettingValue['request']
			>({
				method: 'put',
				url: `/api/settings/${key}`,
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
