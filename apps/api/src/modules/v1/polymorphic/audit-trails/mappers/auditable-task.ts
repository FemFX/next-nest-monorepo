import {
	Attachment,
	TaskChecklist,
	TaskChecklistItem,
	TaskOnEntity,
} from '@prisma/client';
import { TaskEntity } from '../../../tasks/tasks/models';

export class AuditableTaskAttachment {
	id: number;
	title: string;

	constructor(props: Pick<Attachment, 'id' | 'title'>) {
		this.id = props.id;
		this.title = props.title;
	}
}

export class AuditableTaskCheckListItem {
	id: number;
	title: string;
	isChecked: boolean;

	constructor(props: TaskChecklistItem) {
		this.id = props.id;
		this.title = props.title;
		this.isChecked = props.isChecked;
	}
}

export class AuditableTaskCheckList {
	id: number;
	title: string;
	items: AuditableTaskCheckListItem[];

	constructor(props: TaskChecklist & { items: TaskChecklistItem[] }) {
		this.id = props.id;
		this.title = props.title;
		this.items = props.items.sort((a, b) => a.id - b.id);
	}
}

export class AuditableTask {
	status?: string;
	priority?: string;
	coverId?: string;
	title?: string;
	description?: string;
	dueDate?: Date;
	parentId?: number;
	checklists: AuditableTaskCheckList[];
	attachments: AuditableTaskAttachment[];
	// entities:
	contactIDs: number[];
	projectIDs: number[];
	architecturalProjectIDs: number[];
	// members:
	creatorId?: number;
	observerIDs: number[];
	assigneeId?: number;
	coAssigneeIDs: number[];
	//
	startedAt?: Date;
	doneAt?: Date;
	reviewedAt?: Date;
	rejectedAt?: Date;
	completedAt?: Date;
	rejectReason?: string;
	creatorUserId?: number;
	isArchived: boolean;

	constructor(
		data?: typeof TaskEntity.static & {
			attachments?: Pick<Attachment, 'id' | 'title'>[];
			entities?: Pick<
				TaskOnEntity,
				'projectId' | 'contactId' | 'architecturalProjectId'
			>[];
		},
	) {
		this.status = data?.status;
		this.priority = data?.priority;
		this.coverId = data?.coverId ?? undefined;
		this.title = data?.title;
		this.description = data?.description ?? undefined;
		this.dueDate = data?.dueDate ?? undefined;
		this.parentId = data?.parentId ?? undefined;
		this.checklists = data?.checklists.sort((a, b) => a.id - b.id) ?? [];
		this.attachments =
			data?.attachments
				?.map((attachment) => new AuditableTaskAttachment(attachment))
				.sort((a, b) => a.id - b.id) ?? [];
		this.contactIDs =
			data?.entities
				?.filter((e) => e.contactId !== null)
				.map((e) => e.contactId as number)
				.sort((a, b) => a - b) ?? [];
		this.projectIDs =
			data?.entities
				?.filter((e) => e.projectId !== null)
				.map((e) => e.projectId as number)
				.sort((a, b) => a - b) ?? [];
		this.architecturalProjectIDs =
			data?.entities
				?.filter((e) => e.architecturalProjectId !== null)
				.map((e) => e.architecturalProjectId as number)
				.sort((a, b) => a - b) ?? [];
		this.creatorId = data?.creator?.userId;
		this.observerIDs =
			data?.observers.map((e) => e.userId).sort((a, b) => a - b) ?? [];
		this.assigneeId = data?.assignee?.userId;
		this.coAssigneeIDs =
			data?.coAssignees.map((e) => e.userId).sort((a, b) => a - b) ?? [];
		this.startedAt = data?.startedAt;
		this.doneAt = data?.doneAt;
		this.reviewedAt = data?.reviewedAt;
		this.rejectedAt = data?.rejectedAt;
		this.completedAt = data?.completedAt;
		this.rejectReason = data?.rejectReason;
		this.creatorUserId = data?.creator?.userId;
		this.isArchived = data?.isArchived ?? false;
	}
}
