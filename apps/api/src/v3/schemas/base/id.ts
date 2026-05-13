import { z } from 'src/v3/lib/z';

export const id = z.number().int().min(1).describe('Уникальный идентификатор');
