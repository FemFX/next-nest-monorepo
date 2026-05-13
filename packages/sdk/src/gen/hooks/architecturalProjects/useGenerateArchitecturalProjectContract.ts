import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	GenerateArchitecturalProjectContractMutationResponse,
	GenerateArchitecturalProjectContractPathParams,
} from '../../types/architecturalProjects/GenerateArchitecturalProjectContract';

type GenerateArchitecturalProjectContractClient = typeof client<
	GenerateArchitecturalProjectContractMutationResponse,
	Error,
	never
>;
type GenerateArchitecturalProjectContract = {
	data: GenerateArchitecturalProjectContractMutationResponse;
	error: Error;
	request: never;
	pathParams: GenerateArchitecturalProjectContractPathParams;
	queryParams: never;
	headerParams: never;
	response: GenerateArchitecturalProjectContractMutationResponse;
	client: {
		parameters: Partial<
			Parameters<GenerateArchitecturalProjectContractClient>[0]
		>;
		return: Awaited<ReturnType<GenerateArchitecturalProjectContractClient>>;
	};
};
/**
 * @summary Сгенерировать документ
 * @link /api/architectural-projects/:id/documents/generate
 */
export function useGenerateArchitecturalProjectContract(
	options: {
		mutation?: UseMutationOptions<
			GenerateArchitecturalProjectContract['response'],
			GenerateArchitecturalProjectContract['error'],
			{
				id: GenerateArchitecturalProjectContractPathParams['id'];
			}
		>;
		client?: GenerateArchitecturalProjectContract['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useGenerateArchitecturalProjectContract',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				GenerateArchitecturalProjectContract['data'],
				GenerateArchitecturalProjectContract['error'],
				GenerateArchitecturalProjectContract['request']
			>({
				method: 'post',
				url: `/api/architectural-projects/${id}/documents/generate`,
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
