import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateFinancialArticleMutationRequest,
	CreateFinancialArticleMutationResponse,
} from '../../types/financialArticles/CreateFinancialArticle';

type CreateFinancialArticleClient = typeof client<
	CreateFinancialArticleMutationResponse,
	Error,
	CreateFinancialArticleMutationRequest
>;
type CreateFinancialArticle = {
	data: CreateFinancialArticleMutationResponse;
	error: Error;
	request: CreateFinancialArticleMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateFinancialArticleMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateFinancialArticleClient>[0]>;
		return: Awaited<ReturnType<CreateFinancialArticleClient>>;
	};
};
/**
 * @description Создание новой финансовой статьи.
 * @summary Создать
 * @link /api/financial-articles
 */
export function useCreateFinancialArticle(
	options: {
		mutation?: UseMutationOptions<
			CreateFinancialArticle['response'],
			CreateFinancialArticle['error'],
			{
				data: CreateFinancialArticle['request'];
			}
		>;
		client?: CreateFinancialArticle['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateFinancialArticle',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateFinancialArticle['data'],
				CreateFinancialArticle['error'],
				CreateFinancialArticle['request']
			>({
				method: 'post',
				url: '/api/financial-articles',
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
