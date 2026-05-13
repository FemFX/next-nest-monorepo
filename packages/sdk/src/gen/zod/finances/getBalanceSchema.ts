import { z } from 'zod';
import { balanceDtoSchema } from '../balanceDtoSchema';

export const getBalance200Schema = z.lazy(() => balanceDtoSchema);

export const getBalanceQueryResponseSchema = z.lazy(() => balanceDtoSchema);
