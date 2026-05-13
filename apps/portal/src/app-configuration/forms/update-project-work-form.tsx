import {
	DatePicker,
	Select,
	TextArea,
	zodResolver,
} from '@manage-easy/hook-forms';
import { FormField } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import {
	CounterpartyCategory,
	ProjectStatus,
	type UpdateProjectWorkDto,
} from '@manage-easy/sdk/types';
import { updateProjectWorkDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Button, Divider, Loader, Text } from '@gravity-ui/uikit';
import {
	useGetProjectWork,
	useUpdateProjectWork,
} from '@manage-easy/sdk/hooks/projectsWorks';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { CounterpartySelect } from '../form-controls-hooked/counterparty';
import { projectWorkStatusOptions } from '../mappers/project-work-status';

import {
	getGanttDataQueryKey,
	useGetProject,
} from '@manage-easy/sdk/hooks/projects';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { Overlay, Show } from '@manage-easy/ui';

const ProjectWorkChecklistModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-work-checklists').then(
		(e) => e.ProjectWorkChecklistModal,
	),
);

export function UpdateProjectWorkForm({
	projectId,
	workId,
	onClose,
	isOverhead,
}: {
	projectId: number;
	workId: number;
	onClose: () => void;
	isOverhead: boolean;
}) {
	const { data: project } = useGetProject(projectId, {
		query: {
			select: (data) => ({
				status: data.status,
			}),
		},
	});
	const queryClient = useQueryClient();
	const { data: work, isLoading } = useGetProjectWork(workId);
	const form = useForm<UpdateProjectWorkDto>({
		resolver: zodResolver(updateProjectWorkDtoSchema),
		mode: 'onChange',
		defaultValues: {
			subcontractorIds: [],
		},
	});
	useEffect(() => {
		if (work) {
			form.setValue('status', work.status);
			form.setValue('startedAt', work.startedAt);
			form.setValue('completedAt', work.completedAt);
			form.setValue('factStartedAt', work.factStartedAt);
			form.setValue('factCompletedAt', work.factCompletedAt);
			form.setValue('comment', work.comment === 'null' ? '' : work.comment);
			form.setValue(
				'subcontractorIds',
				(work.subcontractors ?? []).map((s) => s.id),
			);
		}
	}, [work, form]);

	const { mutateAsync: updateWork } = useUpdateProjectWork({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getGanttDataQueryKey(projectId),
				});
				await queryClient.invalidateQueries({
					queryKey: getProjectStagesQueryKey(projectId),
				});
				form.reset();
				onClose();
			},
		},
	});

	return (
		<FormWrapper
			submitButtonText="Обновить"
			form={form}
			onSubmit={(data) =>
				updateWork({
					data,
					id: workId,
				})
			}
		>
			<div className="grid grid-cols-2 gap-4">
				<FormField className="col-span-2" label="Статус">
					<Select
						options={projectWorkStatusOptions}
						control={form.control}
						name="status"
					/>
				</FormField>
				<FormField className="col-span-2" label="Примечание">
					<TextArea
						minRows={3}
						control={form.control}
						name="comment"
						placeholder="Введите примечание"
					/>
				</FormField>

				<Show when={project?.status === ProjectStatus.Draft || isOverhead}>
					<Divider className="col-span-2" />
					<Text className="col-span-2" variant="subheader-2">
						План
					</Text>
					<FormField label="Дата начала">
						<DatePicker
							className="w-full"
							control={form.control}
							name="startedAt"
							onUpdate={(e) => {
								if (project?.status === ProjectStatus.Draft) {
									form.setValue('factStartedAt', e);
								}
							}}
						/>
					</FormField>
					<FormField label="Дата окончания">
						<DatePicker
							className="w-full"
							control={form.control}
							name="completedAt"
							onUpdate={(e) => {
								if (project?.status === ProjectStatus.Draft) {
									form.setValue('factCompletedAt', e);
								}
							}}
						/>
					</FormField>
				</Show>

				<Show when={project?.status !== ProjectStatus.Draft}>
					<Divider className="col-span-2" />
					<Text variant="subheader-2" className="col-span-2">
						Факт
					</Text>
					<FormField label="Дата начала">
						<DatePicker
							className="w-full"
							control={form.control}
							name="factStartedAt"
						/>
					</FormField>
					<FormField label="Дата окончания">
						<DatePicker
							className="w-full"
							control={form.control}
							name="factCompletedAt"
						/>
					</FormField>
				</Show>
				<Divider className="col-span-2" />
				<FormField className="col-span-2" label="Субподрядчики">
					<CounterpartySelect
						categories={[CounterpartyCategory.Subcontractor]}
						control={form.control}
						multiple
						numberValue
						hasClear
						filterable
						name="subcontractorIds"
					/>
				</FormField>
				<Button
					className="col-span-2"
					size="l"
					onClick={() =>
						NiceModal.show(ProjectWorkChecklistModal, {
							checklistItems: work?.checklistItems ?? [],
							workId,
							projectId,
						})
					}
				>
					Открыть чек-лист
				</Button>
			</div>
			<Overlay visible={isLoading}>
				<Loader size="l" />
			</Overlay>
		</FormWrapper>
	);
}
