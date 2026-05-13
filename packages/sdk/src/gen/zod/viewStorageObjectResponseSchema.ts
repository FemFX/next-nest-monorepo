import { z } from 'zod';
import type { ViewStorageObjectResponse } from '../types/ViewStorageObjectResponse';

export const viewStorageObjectResponseSchema =
	z.unknown() as z.ZodType<ViewStorageObjectResponse>;
