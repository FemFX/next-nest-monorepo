import type { ReactNode } from 'react';

import { cn } from '@manage-easy/cn';
import {
	type AuditTrailEntity,
	AuditTrailEventType,
} from '@manage-easy/sdk/types';
import dynamic from 'next/dynamic';

import { PriorityLabel } from '@/app-configuration/labels/priority';
import { TaskStatusLabel } from '@/app-configuration/labels/task-status';
import { DynamicAvatarStack } from '@/components/ui/avatar-stack/avatar-stack';
import { DynamicPersonaLabel } from '@/components/ui/persona-label';

import dayjs from '@/lib/dayjs';
import { Eye, EyeSlash } from '@gravity-ui/icons';
import { Button, Disclosure, Icon, Text, Tooltip } from '@gravity-ui/uikit';
import { formatDateDefault } from '@manage-easy/utils';
import { translateField } from '../helper';
import { auditTrailTaskMapper } from './mapper';

const MarkdownPreview = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownPreview),
);

export function formatTaskChange(change: AuditTrailEntity['changes'][number]) {
	const isOldValue = !!(Array.isArray(change.oldValue)
		? change.oldValue.length > 0
		: change.oldValue);
	const isNewValue = !!(Array.isArray(change.newValue)
		? change.newValue.length > 0
		: change.newValue);
	const formatValue = (
		// biome-ignore lint: reason
		value: any,
		path: string[],
		color: 'green' | 'red' = 'green',
	) => {
		if (path.includes('status')) {
			return <TaskStatusLabel value={value} />;
		}
		if (path.includes('checklists')) {
			return (
				<span
					className={cn('p-[2px]', {
						'bg-[#3bc93526] text-[#000000d9]': color === 'green',
						'bg-[#ff040026] text-[#0000008c]': color === 'red',
					})}
				>
					{value.title}
				</span>
			);
		}
		if (path.includes('priority')) {
			return <PriorityLabel value={value} />;
		}
		if (path.includes('description')) {
			return (
				<Disclosure defaultExpanded={false}>
					<Disclosure.Summary>
						{({ id, ariaControls, expanded, onClick }) => (
							<Button
								className="mb-1"
								id={id}
								aria-controls={ariaControls}
								onClick={onClick}
							>
								<Icon data={!expanded ? Eye : EyeSlash} />

								{!expanded ? 'Показать' : 'Скрыть'}
							</Button>
						)}
					</Disclosure.Summary>
					<MarkdownPreview value={value} />
				</Disclosure>
			);
		}
		if (
			path.includes('creatorUserId') ||
			path.includes('creatorId') ||
			path.includes('assigneeId')
		) {
			return <DynamicPersonaLabel id={value} />;
		}
		if (path.includes('observerIDs') || path.includes('coAssigneeIDs')) {
			return <DynamicAvatarStack wide items={value} />;
		}

		if (
			path.includes('deadline') ||
			path.includes('dueDate') ||
			path.includes('startedAt') ||
			path.includes('doneAt') ||
			path.includes('rejectedAt') ||
			path.includes('reviewedAt') ||
			path.includes('completedAt')
		) {
			return (
				<Tooltip
					content={dayjs(value).format('DD.MM.YYYY hh:mm:ss')}
					openDelay={0}
				>
					<Text
						className={cn({
							'bg-[#3bc93526] text-[#000000d9]': color === 'green',
							'bg-[#ff040026] text-[#0000008c]': color === 'red',
						})}
						variant="body-1"
					>
						{formatDateDefault(value)}
					</Text>
				</Tooltip>
			);
		}
		return (
			<span
				className={cn('p-[2px]', {
					'bg-[#3bc93526] text-[#000000d9]': color === 'green',
					'bg-[#ff040026] text-[#0000008c]': color === 'red',
				})}
			>
				{value}
			</span>
		);
	};

	switch (change.eventType) {
		case AuditTrailEventType.Changed:
			return (
				<div className="flex items-center gap-y-2">
					<div className="mr-1 min-w-[148px] font-bold">
						{translateField(auditTrailTaskMapper, change.field)}:
					</div>

					<div className="flex items-center">
						{isOldValue && (
							<span className="ml-2 p-[2px] line-through">
								{
									formatValue(
										change.oldValue,
										change.path as unknown as string[],
										'red',
									) as ReactNode
								}
							</span>
						)}
						{isOldValue && isNewValue && <span className="mx-2">→</span>}
						{isNewValue &&
							(formatValue(
								change.newValue,
								change.path as unknown as string[],
							) as ReactNode)}
					</div>
				</div>
			);
		case AuditTrailEventType.Created:
			return (
				<div className="flex items-center gap-y-2">
					<div className="mr-1 min-w-[148px] font-bold">
						{translateField(auditTrailTaskMapper, change.field)}:
					</div>
					{
						formatValue(
							change.newValue,
							change.path as unknown as string[],
						) as ReactNode
					}
				</div>
			);
	}
}

export function formatTaskAction(
	action: AuditTrailEntity['action'],
	changes: AuditTrailEntity['changes'],
) {
	function formatValue(path: string[]) {
		if (path.includes('status')) {
			return 'статус обновлен';
		}
		if (path.includes('priority')) {
			return 'приоритет обновлен';
		}
		if (path.includes('dueDate')) {
			return 'дедлайн обновлен';
		}
		if (path.includes('observerIDs')) {
			return 'наблюдатели обновлены';
		}
		if (path.includes('tags')) {
			return 'теги обновлены';
		}
		if (path.includes('assigneeId')) {
			return 'исполнитель обновлен';
		}
		if (path.includes('coAssigneeIDs')) {
			return 'соисполнители обновлены';
		}
		if (path.includes('title')) {
			return 'заголовок обновлен';
		}
		if (path.includes('description')) {
			return 'описание обновлено';
		}
		return action;
	}
	if (action === 'задача обновлена') {
		return formatValue(changes[0].path as unknown as string[]);
	}
	return action;
}
