import type { ReactNode } from 'react';

import {
	type AuditTrailEntity,
	AuditTrailEventType,
} from '@manage-easy/sdk/types';

import { auditTrailTaskMapper } from './tasks/mapper';

const isObject = (value: unknown) =>
	value !== null && typeof value === 'object';

export function formatChange(change: AuditTrailEntity['changes'][number]) {
	switch (change.eventType) {
		case AuditTrailEventType.Changed:
			return (
				<div>
					<span className="font-bold">
						{translateField(auditTrailTaskMapper, change.field)}:
					</span>
					{!isObject(change.oldValue) && (
						<div>
							<span className="ml-2 bg-[#ff040026] p-[2px] text-[#0000008c] line-through">
								{change.oldValue as ReactNode}
							</span>
							<span className="mx-2">→</span>
							<span className="text-[ #000000d9] bg-[#3bc93526] p-[2px]">
								{change.newValue as ReactNode}
							</span>
						</div>
					)}
				</div>
			);
		case AuditTrailEventType.Created:
			return (
				<div>
					<span className="font-bold">
						{translateField(auditTrailTaskMapper, change.field)}:
					</span>
					{!isObject(change.newValue) && (
						<span className="text-[ #000000d9] bg-[#3bc93526] p-[2px]">
							{change.newValue as ReactNode}
						</span>
					)}
				</div>
			);
	}
}

export function formatAction(action: AuditTrailEntity['action']) {
	return action;
}

export function translateField(
	mapper: Record<string, string>,
	field: string,
): string {
	const match = field.match(/(\w+)\.(\d+)/);

	if (match) {
		const baseField = match[1];

		if (mapper[baseField]) {
			return `${mapper[baseField]}`;
		}
	}

	return mapper[field] || field;
}
