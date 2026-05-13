import {
	Prisma,
	TaskMemberRole,
	TaskStatus,
	TaskableEntity,
} from '@prisma/client';
import dayjs from 'dayjs';

export enum GetTasksView {
	Inbox = 'inbox',
	Today = 'today',
	Tomorrow = 'tomorrow',
	Week = 'week',
	All = 'all',
	Completed = 'completed',
	WithoutDeadline = 'without_deadline',
	Assigned = 'assigned',
	Observing = 'observing',
	CoAssigned = 'co_assigned',
	WaitingReview = 'waiting_review',
	WithUpcomingDeadlines = 'with_upcoming_deadlines',
}

export class GetTasksQueryDto {
	entityId?: number;
	entityType?: TaskableEntity;

	view?: GetTasksView;

	getWhere(userId: number) {
		const where: {
			status?: Prisma.TaskWhereInput['status'];
			dueDate?: {
				from?: Date;
				to?: Date;
			} | null;
			entity?: {
				entityId: number;
				entityType: TaskableEntity;
			};
			member?:
				| { id: number; role: TaskMemberRole }
				| { OR: { id: number; role: TaskMemberRole }[] };
		} = {};

		// status
		if (
			this.view &&
			[
				GetTasksView.All,
				GetTasksView.Today,
				GetTasksView.Tomorrow,
				GetTasksView.Week,
				GetTasksView.WithoutDeadline,
				GetTasksView.Assigned,
				GetTasksView.Observing,
				GetTasksView.CoAssigned,
				GetTasksView.WithUpcomingDeadlines,
			].includes(this.view)
		) {
			where.status = { not: TaskStatus.Completed };
		}
		if (this.view === GetTasksView.Inbox) {
			where.status = TaskStatus.Open;
		}
		if (this.view === GetTasksView.Assigned) {
			where.status = TaskStatus.InProgress;
		}
		if (this.view === GetTasksView.Completed) {
			where.status = TaskStatus.Completed;
		}

		// dueDate
		if (this.view === GetTasksView.Today) {
			where.dueDate = {
				from: dayjs().startOf('day').toDate(),
				to: dayjs().endOf('day').toDate(),
			};
		}
		if (this.view === GetTasksView.Tomorrow) {
			where.dueDate = {
				from: dayjs().add(1, 'day').startOf('day').toDate(),
				to: dayjs().add(1, 'day').endOf('day').toDate(),
			};
		}
		if (this.view === GetTasksView.Week) {
			where.dueDate = {
				from: dayjs().startOf('week').toDate(),
				to: dayjs().endOf('week').toDate(),
			};
		}
		if (this.view === GetTasksView.WithoutDeadline) {
			where.dueDate = null;
		}

		// member
		if (this.view === GetTasksView.Inbox) {
			where.member = {
				OR: [
					{ id: userId, role: TaskMemberRole.Assignee },
					{ id: userId, role: TaskMemberRole.CoAssignee },
				],
			};
		}
		if (this.view === GetTasksView.Today) {
			where.member = {
				OR: [
					{ id: userId, role: TaskMemberRole.Assignee },
					{ id: userId, role: TaskMemberRole.CoAssignee },
				],
			};
		}
		if (this.view === GetTasksView.Tomorrow) {
			where.member = {
				OR: [
					{ id: userId, role: TaskMemberRole.Assignee },
					{ id: userId, role: TaskMemberRole.CoAssignee },
				],
			};
		}
		if (this.view === GetTasksView.Assigned) {
			where.member = { id: userId, role: TaskMemberRole.Assignee };
		}
		if (this.view === GetTasksView.Observing) {
			where.member = { id: userId, role: TaskMemberRole.Observer };
		}
		if (this.view === GetTasksView.CoAssigned) {
			where.member = { id: userId, role: TaskMemberRole.CoAssignee };
		}
		if (this.view === GetTasksView.WaitingReview) {
			where.status = { not: TaskStatus.Done };
			where.member = { id: userId, role: TaskMemberRole.Creator };
		}

		// entity
		if (this.entityId && this.entityType) {
			where.entity = { entityId: this.entityId, entityType: this.entityType };
		}

		return where;
	}
}
