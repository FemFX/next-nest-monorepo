import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { HttpEndpoint } from 'nestjs-typebox';

import { AuditableEntity } from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { idType, t } from 'src/libs/typebox';
import { auditableToEntityIdKeyMapper } from 'src/providers/prisma/mappers';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	AuditTrailEntity,
	auditTrailInclude,
	mapAuditTrailEntity,
} from './models';

@ApiTags('audit-trails')
@Controller('audit-trails')
export class AuditTrailsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/audit-trails',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(AuditTrailEntity),
			},
			request: [
				{
					type: 'query',
					name: 'entityType',
					schema: t.Reference<AuditableEntity>('AuditableEntity'),
				},
				{
					type: 'query',
					name: 'entityId',
					schema: idType(),
				},
			],
		},
	})
	async getAuditTrails(entityType: AuditableEntity, entityId: number) {
		return this.prismaService.auditTrail
			.findMany({
				where: { [auditableToEntityIdKeyMapper[entityType]]: entityId },
				include: auditTrailInclude,
				orderBy: { createdAt: 'asc' },
			})
			.then((auditTrails) => auditTrails.map(mapAuditTrailEntity));
	}
}
