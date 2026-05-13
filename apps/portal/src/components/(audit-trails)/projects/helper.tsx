import type { ReactNode } from 'react';

import { cn } from '@manage-easy/cn';
import {
	type AuditTrailEntity,
	AuditTrailEventType,
	Role,
} from '@manage-easy/sdk/types';

import { PriorityLabel } from '@/app-configuration/labels/priority';
import { ProjectStatusLabel } from '@/app-configuration/labels/project-status';
import { DynamicPersonaLabel } from '@/components/ui/persona-label';

import { roleMapper } from '@/app-configuration/mappers/role';
import { FileCard } from '@/components/(storage)/file-card';
import { Link } from '@/components/ui/link';
import dayjs from '@/lib/dayjs';
import { FileType } from '@/lib/file-type';
import { routes } from '@/lib/routes';
// import NiceModal from '@ebay/nice-modal-react';
// import { ClockArrowRotateLeft } from '@gravity-ui/icons';
import { dynamicComponent } from '@/utils/dynamic-component';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import NiceModal from '@ebay/nice-modal-react';
import { ClockArrowRotateLeft } from '@gravity-ui/icons';
import { Button, Icon, Text, Tooltip } from '@gravity-ui/uikit';
import { declineWord } from '@manage-easy/decline-word';
import {
	formatDateDefault,
	formatFileSize,
	formatPrice,
} from '@manage-easy/utils';
import { translateField } from '../helper';
import { auditTrailProjectMapper } from './mapper';

const FileVersionsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/file-versions').then(
		(e) => e.FileVersionsModal,
	),
);
const ProjectStageDetailsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-stage-details').then(
		(e) => e.ProjectStageDetailsModal,
	),
);
const ProjectWorkDetailsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-work-details').then(
		(e) => e.ProjectWorkDetailsModal,
	),
);

export function formatProjectChange(
	change: AuditTrailEntity['changes'][number],
) {
	const formatValue = (
		// biome-ignore lint: reason
		value: any,
		path: string[],
		color: 'green' | 'red' = 'green',
	) => {
		if (path.includes('task')) {
			return <Link href={routes.task(value.id)}>{value.title}</Link>;
		}
		if (path.includes('report')) {
			return value.title;
		}
		if (path.includes('order')) {
			return value.title;
		}
		if (path.includes('scan')) {
			return value.title;
		}
		if (path.includes('projectMediaFile')) {
			// return value.file.title
			return (
				<FileCard
					key={value.file.id}
					title={`${value.file.title}${!value.file.title.includes(value.file.object.extension) ? value.file.object.extension : ''}`}
					description={formatFileSize(BigInt(value.file.object.size), true, 2)}
					type={FileType.Image}
					src={getStorageObjectViewUrl(value.file.object.id)}
					createdAt={value.file.createdAt}
					owner={value.file.owner}
				/>
			);
		}
		if (path.includes('projectContact')) {
			return value;
		}
		if (path.includes('startedWork') || path.includes('completedWork')) {
			return (
				<Button
					onClick={() =>
						NiceModal.show(ProjectWorkDetailsModal, {
							workId: value.id,
							projectId: value.projectId,
						})
					}
				>
					{value.title}
				</Button>
			);
		}
		if (path.includes('startedStage') || path.includes('completedStage')) {
			return (
				<Button
					onClick={() =>
						NiceModal.show(ProjectStageDetailsModal, {
							stageId: value.id,
						})
					}
				>
					{value.title}
				</Button>
			);
		}
		if (path.includes('paidStage')) {
			return formatDateDefault(value);
		}
		if (path.includes('projectArchitecturalDocumentation')) {
			return (
				<div className="flex items-center gap-0.5">
					<Link
						className="flex items-center gap-0.5"
						href="#"
						onClick={() =>
							saveFile(getStorageObjectViewUrl(value.objectId), value.title)
						}
					>
						{value.projectArchitecturalDocumentation.title} (
						{formatDateDefault(value.createdAt)})
					</Link>
					<Tooltip content="История изменений" openDelay={200}>
						<Button
							onClick={() =>
								NiceModal.show(FileVersionsModal, {
									fileId: value.id,
								})
							}
						>
							<Icon data={ClockArrowRotateLeft} />
						</Button>
					</Tooltip>
				</div>
			);
		}
		if (path.includes('agreement.created')) {
			return (
				<Link
					href={`/projects/construction/${value.projectId}/documents/${value.id}`}
				>
					{value.title}
				</Link>
			);
		}
		if (path.includes('agreement.signed')) {
			return (
				<Link
					href={`/projects/construction/${value.projectId}/documents/${value.id}`}
				>
					{formatDateDefault(value.signedDate)}
				</Link>
			);
		}
		if (path.includes('member')) {
			return (
				<Link href={`/users/${value.user.id}`}>
					{value.user.displayName} ({roleMapper[value.user.role as Role]})
				</Link>
			);
		}
		if (path.includes('status')) {
			return <ProjectStatusLabel value={value} />;
		}

		if (path.includes('priority')) {
			return <PriorityLabel value={value} />;
		}
		if (path.includes('client')) {
			return <Link href={routes.counterparty(value.id)}>{value.title}</Link>;
		}
		if (
			path.includes('creatorId') ||
			path.includes('foremanId') ||
			path.includes('architectId') ||
			path.includes('managerId')
		) {
			return <DynamicPersonaLabel id={value} />;
		}
		if (path.includes('contractAmount')) {
			return (
				<span
					className={cn('p-[2px]', {
						'bg-[#3bc93526] text-[#000000d9]': color === 'green',
						'bg-[#ff040026] text-[#0000008c]': color === 'red',
					})}
				>
					{formatPrice(value)}
				</span>
			);
		}
		if (path.includes('contractDuration')) {
			return (
				<span
					className={cn('p-[2px]', {
						'bg-[#3bc93526] text-[#000000d9]': color === 'green',
						'bg-[#ff040026] text-[#0000008c]': color === 'red',
					})}
				>
					{`${value} ${declineWord(value, {
						base: 'д',
						one: 'ень',
						two: 'ня',
						five: 'ней',
					})}`}
				</span>
			);
		}
		if (path.includes('contractSignedDate')) {
			return (
				<Tooltip content={dayjs(value).format('DD.MM.YYYY')} openDelay={0}>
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
		if (
			path.includes('deadline') ||
			path.includes('realDeadline') ||
			path.includes('contractDeadline')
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
						{translateField(auditTrailProjectMapper, change.field)}:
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
					<div className="mr-1 min-w-[148px] font-bold">
						{translateField(auditTrailProjectMapper, change.field)}:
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
export function formatProjectAction(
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

		if (path.includes('creatorId')) {
			return 'создатель обновлен';
		}
		if (path.includes('clientId')) {
			return 'клиент обновлен';
		}
		if (path.includes('architectId')) {
			return 'архитектор обновлен';
		}
		if (path.includes('foremanId')) {
			return 'прораб обновлен';
		}
		if (path.includes('managerId')) {
			return 'менеджер обновлен';
		}
		if (path.includes('title')) {
			return 'заголовок обновлен';
		}
		if (path.includes('description')) {
			return 'описание обновлено';
		}
		return action;
	}
	if (action === 'проект обновлен') {
		return formatValue(changes[0].path as unknown as string[]);
	}
	return action;
}
