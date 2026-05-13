import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateProjectIssueButton } from '@/app-configuration/create-buttons/create-issue-button';
import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { routes } from '@/lib/routes';
import { DropdownMenu, Table, useMobile } from '@gravity-ui/uikit';
import { Show } from '@manage-easy/gravity-ui-extended';
import { useCreateAttachments } from '@manage-easy/sdk/hooks/attachments';
import { useGetProjectIssues } from '@manage-easy/sdk/hooks/projectIssues';
import { useGetProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import {
	AttachmentableEntity,
	ProjectIssueType,
	ProjectWorkStatus,
} from '@manage-easy/sdk/types';
import { formatDateDefault } from '@manage-easy/utils';
import { useDisclosure } from '@mantine/hooks';
import { useRouter } from 'next/navigation';
import { ProjectWorkIssuesCollectionWrapper } from '../collection-wrappers/project-work-issues-collection-wrapper';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const ProjectWorkIssuesModal = NiceModal.create<{
	workId: number;
	projectId: number;
	type: ProjectIssueType;
	disabled?: boolean;
}>(({ workId, projectId, type, disabled = false }) => {
	const isMobile = useMobile();
	const modal = useModal();
	return (
		<BaseDialogWrapper
			size={!isMobile ? 'm' : undefined}
			title={type === ProjectIssueType.Defect ? 'Дефектовки' : 'Предписания'}
		>
			<ProjectWorkIssues
				onClose={modal.hide}
				type={type}
				workId={workId}
				projectId={projectId}
				disabled={disabled}
			/>
		</BaseDialogWrapper>
	);
});
function ProjectWorkIssues({
	workId,
	projectId,
	type,
	onClose,
	disabled,
}: {
	workId: number;
	projectId: number;
	type: ProjectIssueType;
	onClose: () => void;
	disabled: boolean;
}) {
	const router = useRouter();
	const { data } = useGetProjectIssues({ type, projectWorkId: workId });
	const { data: work } = useGetProjectWork(workId, {
		query: { select: (data) => ({ status: data.status }) },
	});
	const [isOpen, { open, close }] = useDisclosure();

	const { mutateAsync: createAttachments, isPending } = useCreateAttachments({
		mutation: {
			onSuccess: async () => {
				// onSuccess?.();
			},
		},
	});
	return (
		<ProjectWorkIssuesCollectionWrapper
			title={
				work?.status === ProjectWorkStatus.Completed
					? 'Работа была завершена без проблем'
					: undefined
			}
			description={
				work?.status === ProjectWorkStatus.Completed
					? `Если вы хотите добавить ${type === ProjectIssueType.Defect ? 'дефектовку' : 'предписание'}, переведите работу в предыдущий статус`
					: undefined
			}
			isEmpty={(data ?? []).length === 0}
			projectId={projectId}
			workId={workId}
			type={type}
			disabled={disabled}
		>
			<Table
				className="border"
				data={data ?? []}
				columns={[
					{ id: 'title', name: 'Название', template: ({ title }) => title },

					{
						id: 'dueDate',
						name: 'Дедлайн',
						width: '20%',
						template: ({ dueDate }) => formatDateDefault(dueDate),
					},
					{
						id: 'resolvedAt',
						name: 'Исправлено',
						width: '20%',
						template: ({ resolvedAt }) => formatDateDefault(resolvedAt),
					},
					{
						width: '10%',
						id: 'actions',
						name: '',
						template: (data) => (
							<DropdownMenu
								popupProps={{
									placement: 'left-end',
								}}
								items={[
									{
										action: () => {
											open();
										},
										text: 'Исправлено',
										// iconStart: (
										// 	<Icon data={Pencil} size={16} className="mr-1.5" />
										// ),
									},
									{
										action: () => {
											router.push(
												routes.constructionProjectProblem(projectId, data.id),
											);
											onClose();
										},
										text: 'Открыть',
										// iconStart: (
										// 	<Icon data={Pencil} size={16} className="mr-1.5" />
										// ),
									},
								]}
							/>
						),
					},
				]}
			/>

			<Show when={!disabled}>
				<div className="py-[12px]">
					<CreateProjectIssueButton
						workId={workId}
						projectId={projectId}
						type={type}
					/>
				</div>
			</Show>

			<UploadManagerModal
				isOpen={isOpen}
				onClose={close}
				onSuccess={async (objects) => {
					await createAttachments({
						data: {
							entityType: AttachmentableEntity.ProjectIssue,
							entityId: workId,
							data: objects.map((object, i) => ({
								entityType: AttachmentableEntity.ProjectIssue,
								entityId: workId,
								objectId: object.id,
								title: object.originalFilename,
								order: i + 1,
							})),
						},
					});
				}}
				options={{
					multiply: true,
				}}
			/>
		</ProjectWorkIssuesCollectionWrapper>
	);
}
