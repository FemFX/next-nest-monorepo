import {
	AttachmentableEntity,
	AuditableEntity,
	CommentableEntity,
	TaskableEntity,
} from '@prisma/client';
import { MediableEntity } from 'src/modules/v1/projects/project-media-files/project-mediable.entity';

export const mediableToEntityIdKeyMapper: Record<
	MediableEntity,
	'workId' | 'stageId' | 'reportId'
> = {
	[MediableEntity.Work]: 'workId',
	[MediableEntity.Stage]: 'stageId',
	[MediableEntity.Report]: 'reportId',
};
export const attachmentableToEntityIdKeyMapper: Record<
	AttachmentableEntity,
	| 'commentId'
	| 'planPaymentId'
	| 'transactionId'
	| 'taskId'
	| 'contactId'
	| 'projectReportId'
	| 'supplyOrderId'
	| 'projectIssueId'
	| 'workActId'
	| 'supplyRequestId'
	| 'messageId'
> = {
	[AttachmentableEntity.Comment]: 'commentId',
	[AttachmentableEntity.PlanPayment]: 'planPaymentId',
	[AttachmentableEntity.Transaction]: 'transactionId',
	[AttachmentableEntity.Task]: 'taskId',
	[AttachmentableEntity.Contact]: 'contactId',
	[AttachmentableEntity.ProjectReport]: 'projectReportId',
	[AttachmentableEntity.SupplyOrder]: 'supplyOrderId',
	[AttachmentableEntity.SupplyRequest]: 'supplyRequestId',
	[AttachmentableEntity.ProjectIssue]: 'projectIssueId',
	[AttachmentableEntity.WorkAct]: 'workActId',
	[AttachmentableEntity.Message]: 'messageId',
};

export const auditableToEntityIdKeyMapper: Record<
	AuditableEntity,
	| 'taskId'
	| 'projectId'
	| 'architecturalProjectId'
	| 'contactId'
	| 'projectWorkId'
	| 'projectResourceId'
> = {
	[AuditableEntity.Task]: 'taskId',
	[AuditableEntity.Project]: 'projectId',
	[AuditableEntity.ArchitecturalProject]: 'architecturalProjectId',
	[AuditableEntity.Contact]: 'contactId',
	[AuditableEntity.ProjectResource]: 'projectResourceId',
	[AuditableEntity.ProjectWork]: 'projectWorkId',
};

export const commentableToEntityIdKeyMapper: Record<
	CommentableEntity,
	| 'taskId'
	| 'projectId'
	| 'architecturalProjectId'
	| 'contactId'
	| 'planPaymentId'
	| 'supplyOrderId'
	| 'supplyRequestId'
	| 'workActId'
	| 'projectReportId'
	| 'projectIssueId'
	| 'transactionId'
> = {
	[CommentableEntity.Task]: 'taskId',
	[CommentableEntity.Project]: 'projectId',
	[CommentableEntity.ArchitecturalProject]: 'architecturalProjectId',
	[CommentableEntity.Contact]: 'contactId',
	[CommentableEntity.PlanPayment]: 'planPaymentId',
	[CommentableEntity.SupplyOrder]: 'supplyOrderId',
	[CommentableEntity.SupplyRequest]: 'supplyRequestId',
	[CommentableEntity.WorkAct]: 'workActId',
	[CommentableEntity.ProjectReport]: 'projectReportId',
	[CommentableEntity.ProjectIssue]: 'projectIssueId',
	[CommentableEntity.Transaction]: 'transactionId',
};

export const taskableToEntityIdKeyMapper: Record<
	TaskableEntity,
	| 'projectId'
	| 'architecturalProjectId'
	| 'contactId'
	| 'projectReportId'
	| 'projectIssueId'
> = {
	[TaskableEntity.Project]: 'projectId',
	[TaskableEntity.ArchitecturalProject]: 'architecturalProjectId',
	[TaskableEntity.Contact]: 'contactId',
	[TaskableEntity.ProjectReport]: 'projectReportId',
	[TaskableEntity.ProjectIssue]: 'projectIssueId',
};
