import { z } from 'zod';
import { getSupplyOrderDeliveryEventsResponseSchema } from '../getSupplyOrderDeliveryEventsResponseSchema';

export const getSupplyOrderDeliveryEvents200Schema = z.lazy(
	() => getSupplyOrderDeliveryEventsResponseSchema,
);

export const getSupplyOrderDeliveryEventsQueryResponseSchema = z.lazy(
	() => getSupplyOrderDeliveryEventsResponseSchema,
);
