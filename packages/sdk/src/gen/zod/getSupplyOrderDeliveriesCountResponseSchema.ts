import { z } from 'zod';
import type { GetSupplyOrderDeliveriesCountResponse } from '../types/GetSupplyOrderDeliveriesCountResponse';

export const getSupplyOrderDeliveriesCountResponseSchema = z.array(
	z.object({ month: z.coerce.string(), count: z.coerce.number() }),
) as z.ZodType<GetSupplyOrderDeliveriesCountResponse>;
