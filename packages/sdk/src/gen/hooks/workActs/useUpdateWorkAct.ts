import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateWorkActMutationRequest,
	UpdateWorkActMutationResponse,
	UpdateWorkActPathParams,
} from '../../types/workActs/UpdateWorkAct';

type UpdateWorkActClient = typeof client<
	UpdateWorkActMutationResponse,
	Error,
	UpdateWorkActMutationRequest
>;
type UpdateWorkAct = {
	data: UpdateWorkActMutationResponse;
	error: Error;
	request: UpdateWorkActMutationRequest;
	pathParams: UpdateWorkActPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateWorkActMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateWorkActClient>[0]>;
		return: Awaited<ReturnType<UpdateWorkActClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/work-acts/:id
 */
export function useUpdateWorkAct(
	options: {
		mutation?: UseMutationOptions<
			UpdateWorkAct['response'],
			UpdateWorkAct['error'],
			{
				id: UpdateWorkActPathParams['id'];
				data?: UpdateWorkAct['request'];
			}
		>;
		client?: UpdateWorkAct['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateWorkAct');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateWorkAct['data'],
				UpdateWorkAct['error'],
				UpdateWorkAct['request']
			>({
				method: 'patch',
				url: `/api/work-acts/${id}`,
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
