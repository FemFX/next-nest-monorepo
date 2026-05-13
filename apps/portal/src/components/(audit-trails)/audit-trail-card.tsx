import { cn } from '@bem-react/classname';
import { Loader, Tooltip } from '@gravity-ui/uikit';
import {
	type AuditTrailEntity,
	AuditTrailEventType,
	type AuditableEntity,
} from '@manage-easy/sdk/types';
import { formatTimeAgo } from '@manage-easy/utils';

import {
	formatArchitecturalProjectAction,
	formatArchitecturalProjectChange,
} from './architectural-projects/helper';
import './audit-trail-card.scss';
import dayjs from '@/lib/dayjs';
import { UserAvatar } from '../ui/user-avatar';
import { formatAction, formatChange } from './helper';
import { formatProjectAction, formatProjectChange } from './projects/helper';
import { formatTaskAction, formatTaskChange } from './tasks/helper';

const cnAuditTrail = cn('audit-trail');

export type AuditType = 'task' | 'project' | 'architecturalProject' | 'contact';

export function AuditTrailCard({
	entityType,
	auditTrail,
	isFirst,
	isLast,
	type,
}: {
	entityType: AuditableEntity;
	auditTrail: AuditTrailEntity;
	isFirst?: boolean;
	isLast?: boolean;
	type: AuditType;
}) {
	return (
		<article
			id={`audit-trail-${auditTrail.id}`}
			className={cnAuditTrail({ first: isFirst, last: isLast, desktop: true })}
		>
			<aside className="audit-trail__aside">
				<UserAvatar
					id={auditTrail.user?.id}
					name={
						auditTrail.user?.displayName ??
						`Робот модуля ${entityToRobotName(entityType)}`
					}
					avatarId={auditTrail.user?.avatarId || undefined}
				/>
			</aside>
			<div className="audit-trail__content">
				<header className="audit-trail-header">
					<div className="audit-trail-header__users">
						<div className="audit-trail-header__author">
							<span className="user-name">
								{auditTrail.user?.displayName ??
									`Робот модуля ${entityToRobotName(entityType)}`}
							</span>
						</div>
					</div>
					<div className="audit-trail-header__action">
						<AuditTrailCardActions
							type={type}
							action={auditTrail.action}
							changes={auditTrail.changes}
						/>
					</div>
					<Tooltip
						content={dayjs(auditTrail.createdAt)
							.format('DD.MM.YYYY HH:mm')
							.toString()}
					>
						<time
							className="audit-trail-header__created-at"
							dateTime={new Date(auditTrail.createdAt).toISOString()}
						>
							{formatTimeAgo(auditTrail.createdAt)}
						</time>
					</Tooltip>
				</header>
				<div className="audit-trail-view__text flex w-fit flex-col gap-y-2">
					<AuditTrailCardChanges changes={auditTrail.changes} type={type} />
				</div>
			</div>
			<div className="audit-trail__overlay">
				<Loader size="l" />
			</div>
		</article>
	);
}

function AuditTrailCardChanges({
	changes,
	type,
}: {
	changes: AuditTrailEntity['changes'];
	type: AuditType;
}) {
	return (
		<>
			{mergeSpecialFields(changes).map((change, idx) => {
				switch (type) {
					case 'task':
						return <div key={idx.toString()}>{formatTaskChange(change)}</div>;
					case 'architecturalProject':
						return (
							<div key={idx.toString()}>
								{formatArchitecturalProjectChange(change)}
							</div>
						);
					case 'contact':
						return <div key={idx.toString()}>{formatChange(change)}</div>;
					case 'project':
						return (
							<div key={idx.toString()}>{formatProjectChange(change)}</div>
						);
				}
			})}
		</>
	);
}
function AuditTrailCardActions({
	action,
	changes,
	type,
}: {
	action: AuditTrailEntity['action'];
	changes: AuditTrailEntity['changes'];
	type: AuditType;
}) {
	if (changes.length === 0) {
		return <span>{action}</span>;
	}

	switch (type) {
		case 'task':
			return (
				<span>{formatTaskAction(action, mergeSpecialFields(changes))}</span>
			);
		case 'architecturalProject':
			return <span>{formatArchitecturalProjectAction(action, changes)}</span>;
		case 'contact':
			return <span>{formatAction(action)}</span>;
		case 'project':
			return <span>{formatProjectAction(action, changes)}</span>;
	}
}

function entityToRobotName(entityType: AuditableEntity) {
	switch (entityType) {
		case 'Task':
			return 'Задачи';
		case 'Contact':
			return 'Контакты';
		case 'Project':
			return 'Проекты';
	}
}
function mergeSpecialFields(
	changes: AuditTrailEntity['changes'],
): AuditTrailEntity['changes'] {
	const mergedChanges: AuditTrailEntity['changes'] = [];
	const specialFields = {
		observerIDs: {
			path: ['observerIDs'],
			newValue: [] as number[],
			oldValue: [] as number[],
			eventType: AuditTrailEventType.Changed,
		},
		coAssigneeIDs: {
			path: ['coAssigneeIDs'],
			newValue: [] as number[],
			oldValue: [] as number[],
			eventType: AuditTrailEventType.Changed,
		},
	};

	const groupedClientChanges: {
		path: string[];
		// biome-ignore lint/suspicious/noExplicitAny: <explanation>
		oldValue: Record<string, any>;
		// biome-ignore lint/suspicious/noExplicitAny: <explanation>
		newValue: Record<string, any>;
		eventType: string;
	} = {
		path: ['client'],
		oldValue: {},
		newValue: {},
		eventType: '',
	};

	let hasClientChanges = false;

	for (const change of changes) {
		if (change.field.startsWith('client.')) {
			hasClientChanges = true;
			const subField = change.field.split('.')[1];
			groupedClientChanges.oldValue[subField] = change.oldValue;
			groupedClientChanges.newValue[subField] = change.newValue;
			groupedClientChanges.eventType = change.eventType;
		} else {
			const fieldMatch = change.field.match(/(observerIDs|coAssigneeIDs)/);

			if (fieldMatch) {
				const fieldKey = fieldMatch[0] as keyof typeof specialFields;
				if (Array.isArray(change.newValue) && Array.isArray(change.oldValue)) {
					specialFields[fieldKey].newValue.push(...change.newValue);
					specialFields[fieldKey].oldValue.push(...change.oldValue);
				} else {
					if (
						typeof change.newValue === 'number' ||
						typeof change.newValue === 'string'
					) {
						specialFields[fieldKey].newValue.push(
							Number(change.newValue as string | number),
						);
					}
					if (
						typeof change.oldValue === 'number' ||
						typeof change.oldValue === 'string'
					) {
						specialFields[fieldKey].oldValue.push(
							Number(change.oldValue as string | number),
						);
					}
				}
			} else {
				mergedChanges.push(change);
			}
		}
	}

	if (hasClientChanges) {
		mergedChanges.push({
			field: 'client',
			...groupedClientChanges,
		} as unknown as AuditTrailEntity['changes'][number]);
	}

	if (
		specialFields.observerIDs.newValue.length ||
		specialFields.observerIDs.oldValue.length
	) {
		mergedChanges.push({
			field: 'observerIDs',
			...specialFields.observerIDs,
		} as unknown as AuditTrailEntity['changes'][number]);
	}

	if (
		specialFields.coAssigneeIDs.newValue.length ||
		specialFields.coAssigneeIDs.oldValue.length
	) {
		mergedChanges.push({
			field: 'coAssigneeIDs',
			...specialFields.coAssigneeIDs,
		} as unknown as AuditTrailEntity['changes'][number]);
	}

	return mergedChanges;
}
