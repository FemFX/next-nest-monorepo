import { z } from 'zod';
import type { GetFinancialAccountsOptionsResponse } from '../types/GetFinancialAccountsOptionsResponse';

export const getFinancialAccountsOptionsResponseSchema = z.array(
	z.object({
		value: z.coerce.string().describe('\u041A\u043B\u044E\u0447'),
		content: z.coerce
			.string()
			.describe('\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435'),
	}),
) as z.ZodType<GetFinancialAccountsOptionsResponse>;
