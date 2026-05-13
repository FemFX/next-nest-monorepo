import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	GenerateProjectContractMutationResponse,
	GenerateProjectContractPathParams,
} from '../../types/projects/GenerateProjectContract';

type GenerateProjectContractClient = typeof client<
	GenerateProjectContractMutationResponse,
	Error,
	never
>;
type GenerateProjectContract = {
	data: GenerateProjectContractMutationResponse;
	error: Error;
	request: never;
	pathParams: GenerateProjectContractPathParams;
	queryParams: never;
	headerParams: never;
	response: GenerateProjectContractMutationResponse;
	client: {
		parameters: Partial<Parameters<GenerateProjectContractClient>[0]>;
		return: Awaited<ReturnType<GenerateProjectContractClient>>;
	};
};
/**
 * @summary Сгенерировать документ
 * @link /api/projects/:id/documents/generate
 */
export function useGenerateProjectContract(
	options: {
		mutation?: UseMutationOptions<
			GenerateProjectContract['response'],
			GenerateProjectContract['error'],
			{
				id: GenerateProjectContractPathParams['id'];
			}
		>;
		client?: GenerateProjectContract['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useGenerateProjectContract',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				GenerateProjectContract['data'],
				GenerateProjectContract['error'],
				GenerateProjectContract['request']
			>({
				method: 'post',
				url: `/api/projects/${id}/documents/generate`,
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
