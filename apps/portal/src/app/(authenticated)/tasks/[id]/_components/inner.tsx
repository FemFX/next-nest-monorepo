'use client';

import { ReactNode, createContext, useContext, useState } from 'react';

import { Divider, Text } from '@gravity-ui/uikit';
import { useGetTask } from '@manage-easy/sdk/hooks/tasks';
import {
	AttachmentableEntity,
	AuditableEntity,
	type CommentEntity,
	CommentableEntity,
	TaskStatus,
} from '@manage-easy/sdk/types';
import { formatDate, formatTimeAgo } from '@manage-easy/utils';

import { TaskStatusLabel } from '@/app-configuration/labels/task-status';
import { InWorkButton } from '@/app/(authenticated)/tasks/[id]/_components/actions/in-work-button';
import { UploadAttachmentButton } from '@/components/(attachments)/upload-attachment-button';
import { CommentInput } from '@/components/(comments)/comment-input';
import { Activities } from './(activities)/activities';
import { AcceptButton } from './actions/accept-button';
import { AddChecklistButton } from './actions/add-checklist-button';
import { RejectButton } from './actions/reject-button';
import { UploadCoverButton } from './actions/upload-cover-button';
import { Checklists } from './checklists';
import { TaskNavBarTitle } from './nav-bar-title';

export function TaskHeader({ taskId }: { taskId: number }) {
	const { data, isLoading } = useGetTask(taskId, {
		query: {
			select: (data) => ({
				title: data.title,
				status: data.status,
				// projectReportId: data.projectReportId,
				// needMaterials: data.needMaterials,
				createdAt: data.createdAt,
				updatedAt: data.updatedAt,
			}),
		},
	});

	return (
		<>
			<div className="flex w-full gap-3">
				{data?.status && <TaskStatusLabel value={data.status} size="xs" />}
				{/*{data?.projectReportId && (*/}
				{/*	<Label theme="info" className="rounded-[16px]!" size="m">*/}
				{/*		Отчет по объекту*/}
				{/*	</Label>*/}
				{/*)}*/}
				{/*{data?.needMaterials && (*/}
				{/*	<Label theme="danger" className="rounded-[16px]!" size="m">*/}
				{/*		Нужен материал*/}
				{/*	</Label>*/}
				{/*)}*/}
			</div>
			<div className="flex w-full justify-between gap-[24px]">
				<div className="flex w-full flex-col gap-[4px]">
					{isLoading ? (
						<Text variant="header-2">Загрузка...</Text>
					) : (
						<TaskNavBarTitle
							taskId={taskId}
							taskTitle={data?.title ?? 'Загрузка...'}
						/>
					)}
					<Text color="secondary">
						Создано&nbsp;
						{data?.createdAt && (
							<span title={formatDate(data.createdAt, { includeTime: true })}>
								{formatTimeAgo(data.createdAt)}
							</span>
						)}
						, обновлено&nbsp;
						{data?.updatedAt && (
							<span title={formatDate(data.updatedAt, { includeTime: true })}>
								{formatTimeAgo(data.updatedAt)}
							</span>
						)}
					</Text>
				</div>
				{data?.status === TaskStatus.Open && <InWorkButton taskId={taskId} />}
				{data?.status === TaskStatus.Done && (
					<div className="flex items-center gap-[12px]">
						<AcceptButton taskId={taskId} />
						<RejectButton taskId={taskId} />
					</div>
				)}
			</div>
		</>
	);
}

export function TaskChecklists({ taskId }: { taskId: number }) {
	const { data: checklists } = useGetTask(taskId, {
		query: {
			select: (data) => data.checklists,
		},
	});

	if (!checklists || checklists.length === 0) {
		return null;
	}

	return (
		<>
			<Divider />
			<Checklists checklists={checklists} />
			<Divider />
			<div>
				<AddChecklistButton taskId={taskId} />
			</div>
		</>
	);
}

export function TaskActions({ taskId }: { taskId: number }) {
	const { data } = useGetTask(taskId, {
		query: {
			select: (data) => ({
				hasCover: !!data.coverId,
				hasChecklists: data.checklists.length > 0,
				hasAttachments: data.attachmentsCount > 0,
			}),
		},
	});

	if (!data || (data.hasCover && data.hasChecklists && data.hasAttachments)) {
		return null;
	}

	return (
		<div className="flex max-md:flex-wrap md:items-center gap-[12px]">
			{!data.hasChecklists && <AddChecklistButton taskId={taskId} />}
			{!data.hasAttachments && (
				<UploadAttachmentButton
					entity={AttachmentableEntity.Task}
					entityId={taskId}
				/>
			)}
			{!data.hasCover && <UploadCoverButton taskId={taskId} />}
		</div>
	);
}

export function TaskActivities({ taskId }: { taskId: number }) {
	const { setReplyTo } = useReplyTo();
	return (
		<Activities
			type="task"
			entityAuditableType={AuditableEntity.Task}
			entityCommentType={CommentableEntity.Task}
			entityId={taskId}
			setReplyTo={setReplyTo}
		/>
	);
}
export function TaskCommentInput({ taskId }: { taskId: number }) {
	const { setReplyTo, replyTo } = useReplyTo();
	return (
		<CommentInput
			setReplyTo={setReplyTo}
			replyTo={replyTo}
			entityId={taskId}
			type={CommentableEntity.Task}
		/>
	);
}

type ReplyToContextType = {
	replyTo: CommentEntity | null;
	setReplyTo: React.Dispatch<React.SetStateAction<CommentEntity | null>>;
};

const ReplyToContext = createContext<ReplyToContextType | undefined>(undefined);

export function ReplyToProvider({ children }: { children: ReactNode }) {
	const [replyTo, setReplyTo] = useState<CommentEntity | null>(null);

	return (
		<ReplyToContext.Provider value={{ replyTo, setReplyTo }}>
			{children}
		</ReplyToContext.Provider>
	);
}

function useReplyTo() {
	const context = useContext(ReplyToContext);
	if (!context) {
		throw new Error('useReplyTo must be used within a ReplyToProvider');
	}
	return context;
}
