import { z } from 'src/v3/lib/z';

export const ArchivableSchema = z.object({
	isArchived: z.boolean().describe('Флаг архивирования'),
});
