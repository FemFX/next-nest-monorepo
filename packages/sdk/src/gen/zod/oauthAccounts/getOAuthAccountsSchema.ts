import { z } from 'zod';
import { getOAuthAccountsResponseSchema } from '../getOAuthAccountsResponseSchema';

export const getOAuthAccounts200Schema = z.lazy(
	() => getOAuthAccountsResponseSchema,
);

export const getOAuthAccountsQueryResponseSchema = z.lazy(
	() => getOAuthAccountsResponseSchema,
);
