import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteFinancialArticleMutationResponse,
	DeleteFinancialArticlePathParams,
} from '../../types/financialArticles/DeleteFinancialArticle';

type DeleteFinancialArticleClient = typeof client<
	DeleteFinancialArticleMutationResponse,
	Error,
	never
>;
type DeleteFinancialArticle = {
	data: DeleteFinancialArticleMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteFinancialArticlePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteFinancialArticleMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteFinancialArticleClient>[0]>;
		return: Awaited<ReturnType<DeleteFinancialArticleClient>>;
	};
};
/**
 * @description Удаление финансовой статьи.
 * @summary Удалить
 * @link /api/financial-articles/:id
 */
export function useDeleteFinancialArticle(
	options: {
		mutation?: UseMutationOptions<
			DeleteFinancialArticle['response'],
			DeleteFinancialArticle['error'],
			{
				id: DeleteFinancialArticlePathParams['id'];
			}
		>;
		client?: DeleteFinancialArticle['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteFinancialArticle',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteFinancialArticle['data'],
				DeleteFinancialArticle['error'],
				DeleteFinancialArticle['request']
			>({
				method: 'delete',
				url: `/api/financial-articles/${id}`,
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
