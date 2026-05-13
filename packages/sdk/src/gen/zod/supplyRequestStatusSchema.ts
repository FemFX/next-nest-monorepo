import { z } from 'zod';
import type { SupplyRequestStatus } from '../types/SupplyRequestStatus';

export const supplyRequestStatusSchema = z.enum([
	'New',
	'Accepted',
	'Done',
	'Duplicate',
]) as z.ZodType<SupplyRequestStatus>;
