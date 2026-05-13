import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateFileVersionMutationRequest,
	CreateFileVersionMutationResponse,
	CreateFileVersionPathParams,
} from '../../types/files/CreateFileVersion';

type CreateFileVersionClient = typeof client<
	CreateFileVersionMutationResponse,
	Error,
	CreateFileVersionMutationRequest
>;
type CreateFileVersion = {
	data: CreateFileVersionMutationResponse;
	error: Error;
	request: CreateFileVersionMutationRequest;
	pathParams: CreateFileVersionPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateFileVersionMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateFileVersionClient>[0]>;
		return: Awaited<ReturnType<CreateFileVersionClient>>;
	};
};
/**
 * @summary Создать версию
 * @link /api/files/:id/version
 */
export function useCreateFileVersion(
	options: {
		mutation?: UseMutationOptions<
			CreateFileVersion['response'],
			CreateFileVersion['error'],
			{
				id: CreateFileVersionPathParams['id'];
				data: CreateFileVersion['request'];
			}
		>;
		client?: CreateFileVersion['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateFileVersion',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				CreateFileVersion['data'],
				CreateFileVersion['error'],
				CreateFileVersion['request']
			>({
				method: 'post',
				url: `/api/files/${id}/version`,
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
