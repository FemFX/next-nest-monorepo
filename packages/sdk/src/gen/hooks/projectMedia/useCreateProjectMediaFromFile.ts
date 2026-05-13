import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectMediaFromFileMutationRequest,
	CreateProjectMediaFromFileMutationResponse,
	CreateProjectMediaFromFilePathParams,
} from '../../types/projectMedia/CreateProjectMediaFromFile';

type CreateProjectMediaFromFileClient = typeof client<
	CreateProjectMediaFromFileMutationResponse,
	Error,
	CreateProjectMediaFromFileMutationRequest
>;
type CreateProjectMediaFromFile = {
	data: CreateProjectMediaFromFileMutationResponse;
	error: Error;
	request: CreateProjectMediaFromFileMutationRequest;
	pathParams: CreateProjectMediaFromFilePathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectMediaFromFileMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectMediaFromFileClient>[0]>;
		return: Awaited<ReturnType<CreateProjectMediaFromFileClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/project-media-files/fromFile/:fileId/create
 */
export function useCreateProjectMediaFromFile(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectMediaFromFile['response'],
			CreateProjectMediaFromFile['error'],
			{
				fileId: CreateProjectMediaFromFilePathParams['fileId'];
				data?: CreateProjectMediaFromFile['request'];
			}
		>;
		client?: CreateProjectMediaFromFile['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectMediaFromFile',
	);
	return useMutation({
		mutationFn: async ({ fileId, data }) => {
			const res = await client<
				CreateProjectMediaFromFile['data'],
				CreateProjectMediaFromFile['error'],
				CreateProjectMediaFromFile['request']
			>({
				method: 'post',
				url: `/api/project-media-files/fromFile/${fileId}/create`,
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
