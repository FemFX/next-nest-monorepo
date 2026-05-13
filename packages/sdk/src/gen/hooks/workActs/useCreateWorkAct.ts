import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateWorkActMutationRequest,
	CreateWorkActMutationResponse,
} from '../../types/workActs/CreateWorkAct';

type CreateWorkActClient = typeof client<
	CreateWorkActMutationResponse,
	Error,
	CreateWorkActMutationRequest
>;
type CreateWorkAct = {
	data: CreateWorkActMutationResponse;
	error: Error;
	request: CreateWorkActMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateWorkActMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateWorkActClient>[0]>;
		return: Awaited<ReturnType<CreateWorkActClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/work-acts
 */
export function useCreateWorkAct(
	options: {
		mutation?: UseMutationOptions<
			CreateWorkAct['response'],
			CreateWorkAct['error'],
			{
				data: CreateWorkAct['request'];
			}
		>;
		client?: CreateWorkAct['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateWorkAct');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateWorkAct['data'],
				CreateWorkAct['error'],
				CreateWorkAct['request']
			>({
				method: 'post',
				url: '/api/work-acts',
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
