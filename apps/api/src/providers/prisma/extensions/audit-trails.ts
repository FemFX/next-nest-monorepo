import { diff } from '@manage-easy/aggregate-changes';
import { AuditableEntity, Prisma, PrismaClient } from '@prisma/client';
import { auditableToEntityIdKeyMapper } from '../mappers';

const xPrisma = new PrismaClient();

export const auditTrailsExtension = Prisma.defineExtension({
	name: 'auditTrails',
	model: {
		auditTrail: {
			// biome-ignore lint: reason
			collect: async <T extends Record<string, any> | any[]>({
				entity,
				action,
				after,
				before,
				performerId,
			}: {
				entity: { id: number; type: AuditableEntity };
				before: T;
				after: T;
				action: string;
				performerId: number;
			}) => {
				const changes = diff(before, after);
				if (changes.length === 0) {
					return;
				}
				const entityIdKey = auditableToEntityIdKeyMapper[entity.type];
				return xPrisma.auditTrail.create({
					data: {
						entity: entity.type,
						action,
						changes,
						[entityIdKey]: entity.id,
						performerId,
					},
				});
			},
		},
	},
});
