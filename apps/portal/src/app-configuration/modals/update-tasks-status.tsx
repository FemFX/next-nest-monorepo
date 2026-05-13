import { useState } from 'react';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';
import { useUpdateTasks } from '@manage-easy/sdk/hooks/tasks';
import { TaskStatus } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { getTaskStatusOptions } from '@/app/(authenticated)/tasks/[id]/_components/task-status';
import { useUser } from '@/components/providers/session.provider';
import { SingleSelect } from '@/components/ui/inputs/single-select';

export const ChangeTasksStatusDialog = NiceModal.create<{ taskIds: number[] }>(
	({ taskIds }) => {
		const modal = useModal();

		const user = useUser();

		const [status, setStatus] = useState<TaskStatus>(TaskStatus.Open);

		const { mutateAsync: bulkUpdate, isPending } = useUpdateTasks({
			mutation: {
				onSuccess: async () => {
					setStatus(TaskStatus.Open);
					await modal.hide();
				},
			},
		});

		return (
			<BaseDialogWrapper title="Сменить статус задач" size="s">
				<SingleSelect
					width="max"
					size="l"
					options={getTaskStatusOptions(
						undefined,
						user.isAdmin || user.role === 'Director',
					)}
					value={status}
					onUpdate={(e) => setStatus(e as TaskStatus)}
					loading={isPending}
				/>

				<div className="mt-4 flex items-center justify-end gap-4 pb-[10px]">
					<Button
						view="action"
						size="l"
						onClick={async () => {
							await bulkUpdate({
								data: { ids: taskIds, data: { status } },
							});
						}}
						loading={isPending}
					>
						Сохранить
					</Button>
				</div>
			</BaseDialogWrapper>
		);
	},
);
