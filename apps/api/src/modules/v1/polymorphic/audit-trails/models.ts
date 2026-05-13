import { Difference } from '@manage-easy/aggregate-changes';
import { Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { idType, t } from 'src/libs/typebox';
import { UserEntity } from '../../../v3/users/users.models';

export const auditTrailInclude = {
	performer: true,
} satisfies Prisma.AuditTrailInclude;

export type AuditTrailEntityProps = Prisma.AuditTrailGetPayload<{
	include: typeof auditTrailInclude;
}>;

export enum AuditTrailEventType {
	Created = 'Created',
	Removed = 'Removed',
	Changed = 'Changed',
}
export const AuditTrailEvent = Type.Object({
	field: Type.String({ examples: ['checklists.0'] }),
	path: Type.Array(Type.Union([Type.String(), Type.Number()]), {
		examples: ['checklists', 0],
	}),
	eventType: t.Reference<AuditTrailEventType>('AuditTrailEventType'),
	oldValue: Type.Optional(Type.Any()),
	newValue: Type.Optional(Type.Any()),
});

export function mapAuditTrailEvent(
	difference: Difference,
): typeof AuditTrailEvent.static {
	return {
		field: difference.path.join('.'),
		path: difference.path,
		eventType: {
			CREATE: AuditTrailEventType.Created,
			REMOVE: AuditTrailEventType.Removed,
			CHANGE: AuditTrailEventType.Changed,
		}[difference.type],
		oldValue: 'oldValue' in difference ? difference.oldValue : undefined,
		newValue: 'value' in difference ? difference.value : undefined,
	};
}

export const AuditTrailEntity = Type.Object({
	id: idType({ description: 'Id' }),
	action: Type.String(),
	changes: Type.Array(AuditTrailEvent),
	user: Type.Optional(t.Reference<UserEntity>('UserEntity')),
	createdAt: t.Date({ description: 'Дата создания' }),
});

export function mapAuditTrailEntity(
	props: AuditTrailEntityProps,
): typeof AuditTrailEntity.static {
	return {
		id: props.id,
		action: props.action,
		changes: props.changes.map(mapAuditTrailEvent),
		user: {
			...props.performer,
			role: props.performer.role,
		},
		createdAt: props.createdAt,
	};
}
