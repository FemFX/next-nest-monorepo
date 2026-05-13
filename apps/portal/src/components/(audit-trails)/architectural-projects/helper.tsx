import type { ReactNode } from 'react';

import { cn } from '@manage-easy/cn';
import {
	type AuditTrailEntity,
	AuditTrailEventType,
} from '@manage-easy/sdk/types';

import { ArchitecturalProjectStatusLabel } from '@/app-configuration/labels/architectural-project-status';
import { MaterialLabel } from '@/app-configuration/labels/material';
import { PriorityLabel } from '@/app-configuration/labels/priority';
import { Storey, storeyMapper } from '@/app-configuration/mappers/storey';

import { Link } from '@/components/ui/link';
import dayjs from '@/lib/dayjs';
import { routes } from '@/lib/routes';
import { Text, Tooltip } from '@gravity-ui/uikit';
import { formatDateDefault } from '@manage-easy/utils';
import { translateField } from '../helper';
import { auditTrailArchitecturalProjectMapper } from './mapper';

export function formatArchitecturalProjectChange(
	change: AuditTrailEntity['changes'][number],
) {
	const formatValue = (
		// biome-ignore lint: reason
		value: any,
		path: string[],
		color: 'green' | 'red' = 'green',
	) => {
		if (path.includes('status')) {
			return <ArchitecturalProjectStatusLabel value={value} />;
		}
		if (path.includes('material')) {
			return <MaterialLabel value={value} />;
		}
		if (path.includes('storey')) {
			return (
				<span
					className={cn('p-[2px]', {
						'bg-[#3bc93526] text-[#000000d9]': color === 'green',
						'bg-[#ff040026] text-[#0000008c]': color === 'red',
					})}
				>
					{storeyMapper[value as Storey]}
				</span>
			);
		}

		if (path.includes('priority')) {
			return <PriorityLabel value={value} />;
		}
		if (path.includes('client')) {
			return <Link href={routes.counterparty(value.id)}>{value.title}</Link>;
		}
		if (path.includes('deadline')) {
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
					<div className="mr-1 min-w-[168px] font-bold">
						{translateField(auditTrailArchitecturalProjectMapper, change.field)}
						:
					</div>

					<div className="flex items-center">
						{!!change.oldValue && (
							<>
								<span className="ml-2 p-[2px] line-through">
									{
										formatValue(
											change.oldValue,
											change.path as unknown as string[],
											'red',
										) as ReactNode
									}
								</span>
								<span className="mx-2">→</span>
							</>
						)}

						{
							formatValue(
								change.newValue,
								change.path as unknown as string[],
							) as ReactNode
						}
					</div>
				</div>
			);
		case AuditTrailEventType.Created:
			return (
				<div className="flex items-center gap-y-2">
					<div className="mr-1 min-w-[168px] font-bold">
						{translateField(auditTrailArchitecturalProjectMapper, change.field)}
						:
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
export function formatArchitecturalProjectAction(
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
		if (path.includes('deadline')) {
			return 'дедлайн обновлен';
		}
		if (path.includes('material')) {
			return 'материал обновлен';
		}
		if (path.includes('storey')) {
			return 'этажность обновлена';
		}
		if (path.includes('client')) {
			return 'клиент обновлен';
		}
		if (path.includes('title')) {
			return 'заголовок обновлен';
		}
		if (path.includes('description')) {
			return 'описание обновлено';
		}
		return action;
	}
	if (action === 'архитектурный проект обновлен') {
		return formatValue(changes[0].path as unknown as string[]);
	}
	return action;
}
