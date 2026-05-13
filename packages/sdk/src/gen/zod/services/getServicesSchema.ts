import { z } from 'zod';
import { serviceEntitySchema } from '../serviceEntitySchema';

export const getServices200Schema = z.array(z.lazy(() => serviceEntitySchema));

export const getServicesQueryResponseSchema = z.array(
	z.lazy(() => serviceEntitySchema),
);
