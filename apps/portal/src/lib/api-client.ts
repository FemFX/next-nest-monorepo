import { contract } from '@repo/api-contracts';
import { initTsrReactQuery } from '@ts-rest/react-query/v5';

export const apiClient = initTsrReactQuery(contract, {
	baseUrl: `${process.env.NEXT_PUBLIC_API_URL}/api`,
	credentials: 'include',
	jsonQuery: true,
	validateResponse: process.env.NODE_ENV !== 'production',
});
