import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateServiceMutationRequest,
	CreateServiceMutationResponse,
} from '../../types/services/CreateService';

type CreateServiceClient = typeof client<
	CreateServiceMutationResponse,
	Error,
	CreateServiceMutationRequest
>;
type CreateService = {
	data: CreateServiceMutationResponse;
	error: Error;
	request: CreateServiceMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateServiceMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateServiceClient>[0]>;
		return: Awaited<ReturnType<CreateServiceClient>>;
	};
};
/**
 * @description Создание нового сервиса.
 * @summary Создать
 * @link /api/services
 */
export function useCreateService(
	options: {
		mutation?: UseMutationOptions<
			CreateService['response'],
			CreateService['error'],
			{
				data: CreateService['request'];
			}
		>;
		client?: CreateService['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateService');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateService['data'],
				CreateService['error'],
				CreateService['request']
			>({
				method: 'post',
				url: '/api/services',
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
