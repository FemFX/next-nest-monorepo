import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateFinancialArticleMutationRequest,
	UpdateFinancialArticleMutationResponse,
	UpdateFinancialArticlePathParams,
} from '../../types/financialArticles/UpdateFinancialArticle';

type UpdateFinancialArticleClient = typeof client<
	UpdateFinancialArticleMutationResponse,
	Error,
	UpdateFinancialArticleMutationRequest
>;
type UpdateFinancialArticle = {
	data: UpdateFinancialArticleMutationResponse;
	error: Error;
	request: UpdateFinancialArticleMutationRequest;
	pathParams: UpdateFinancialArticlePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateFinancialArticleMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateFinancialArticleClient>[0]>;
		return: Awaited<ReturnType<UpdateFinancialArticleClient>>;
	};
};
/**
 * @description Обновление существующей финансовой статьи.
 * @summary Обновить
 * @link /api/financial-articles/:id
 */
export function useUpdateFinancialArticle(
	options: {
		mutation?: UseMutationOptions<
			UpdateFinancialArticle['response'],
			UpdateFinancialArticle['error'],
			{
				id: UpdateFinancialArticlePathParams['id'];
				data?: UpdateFinancialArticle['request'];
			}
		>;
		client?: UpdateFinancialArticle['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateFinancialArticle',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateFinancialArticle['data'],
				UpdateFinancialArticle['error'],
				UpdateFinancialArticle['request']
			>({
				method: 'patch',
				url: `/api/financial-articles/${id}`,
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
