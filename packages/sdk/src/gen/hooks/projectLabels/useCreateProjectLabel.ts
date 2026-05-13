import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectLabelMutationRequest,
	CreateProjectLabelMutationResponse,
} from '../../types/projectLabels/CreateProjectLabel';

type CreateProjectLabelClient = typeof client<
	CreateProjectLabelMutationResponse,
	Error,
	CreateProjectLabelMutationRequest
>;
type CreateProjectLabel = {
	data: CreateProjectLabelMutationResponse;
	error: Error;
	request: CreateProjectLabelMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateProjectLabelMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectLabelClient>[0]>;
		return: Awaited<ReturnType<CreateProjectLabelClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/project-labels
 */
export function useCreateProjectLabel(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectLabel['response'],
			CreateProjectLabel['error'],
			{
				data: CreateProjectLabel['request'];
			}
		>;
		client?: CreateProjectLabel['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectLabel',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateProjectLabel['data'],
				CreateProjectLabel['error'],
				CreateProjectLabel['request']
			>({
				method: 'post',
				url: '/api/project-labels',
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
