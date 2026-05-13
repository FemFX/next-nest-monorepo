import { useState } from 'react';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';
import { useGetTaskMembers } from '@manage-easy/sdk/hooks/taskMembers';
import { useDelegateTask } from '@manage-easy/sdk/hooks/tasks';

import { UserSelect } from '@/app-configuration/form-controls/user';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const DelegateTaskDialog = NiceModal.create<{ taskId: number }>(
	({ taskId }) => {
		const modal = useModal();

		const { data: members } = useGetTaskMembers(taskId);

		const [newAssigneeId, setAssigneeId] = useState<number | null>(null);

		const { mutateAsync: delegateTask, isPending } = useDelegateTask({
			mutation: {
				onSuccess: async () => {
					await modal.hide();
				},
			},
		});

		return (
			<BaseDialogWrapper title={`Делегировать задачу №${taskId}`} size="s">
				<UserSelect
					value={newAssigneeId}
					onUpdate={(e) => setAssigneeId(e)}
					excludeIDs={members?.map((m) => m.userId)}
					excludeMe
					width="max"
				/>
				<div className="mt-4 flex items-center justify-end gap-4 pb-[10px]">
					<Button size="l" onClick={modal.hide} loading={isPending}>
						Отмена
					</Button>
					<Button
						size="l"
						view="action"
						disabled={!newAssigneeId}
						onClick={async () => {
							if (newAssigneeId) {
								await delegateTask({
									id: taskId,
									data: { userId: newAssigneeId },
								});
							}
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
