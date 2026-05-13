import { z } from 'zod';
import type { SupplyOrderStatus } from '../types/SupplyOrderStatus';

export const supplyOrderStatusSchema = z.enum([
	'InProgress',
	'InProduction',
	'InDelivery',
	'Done',
]) as z.ZodType<SupplyOrderStatus>;
