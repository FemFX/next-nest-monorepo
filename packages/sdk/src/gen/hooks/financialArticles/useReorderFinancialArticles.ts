import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderFinancialArticlesMutationRequest,
	ReorderFinancialArticlesMutationResponse,
} from '../../types/financialArticles/ReorderFinancialArticles';

type ReorderFinancialArticlesClient = typeof client<
	ReorderFinancialArticlesMutationResponse,
	Error,
	ReorderFinancialArticlesMutationRequest
>;
type ReorderFinancialArticles = {
	data: ReorderFinancialArticlesMutationResponse;
	error: Error;
	request: ReorderFinancialArticlesMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: ReorderFinancialArticlesMutationResponse;
	client: {
		parameters: Partial<Parameters<ReorderFinancialArticlesClient>[0]>;
		return: Awaited<ReturnType<ReorderFinancialArticlesClient>>;
	};
};
/**
 * @description Сортировка финансовых статей.
 * @summary Сортировать
 * @link /api/financial-articles/reorder/bulk
 */
export function useReorderFinancialArticles(
	options: {
		mutation?: UseMutationOptions<
			ReorderFinancialArticles['response'],
			ReorderFinancialArticles['error'],
			{
				data: ReorderFinancialArticles['request'];
			}
		>;
		client?: ReorderFinancialArticles['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useReorderFinancialArticles',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				ReorderFinancialArticles['data'],
				ReorderFinancialArticles['error'],
				ReorderFinancialArticles['request']
			>({
				method: 'patch',
				url: '/api/financial-articles/reorder/bulk',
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
