import { useState } from 'react';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';
import { useUpdateTaskMembers } from '@manage-easy/sdk/hooks/taskMembers';
import { TaskMemberRole } from '@manage-easy/sdk/types';

import { UserSelect } from '@/app-configuration/form-controls/user';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const ChangeTasksAssigneeDialog = NiceModal.create<{
	taskIds: number[];
}>(({ taskIds }) => {
	const modal = useModal();
	const [assigneeId, setAssigneeId] = useState<number | null>(null);

	const { mutateAsync: bulkUpdate, isPending } = useUpdateTaskMembers({
		mutation: {
			onSuccess: async () => {
				setAssigneeId(null);
				await modal.hide();
			},
		},
	});

	return (
		<BaseDialogWrapper title="Сменить исполнителя задач" size="s">
			<UserSelect value={assigneeId} onUpdate={setAssigneeId} />
			<div className="mt-4 flex items-center justify-end gap-4 pb-[10px]">
				<Button
					view="action"
					size="l"
					disabled={!assigneeId}
					onClick={async () => {
						if (assigneeId) {
							await bulkUpdate({
								data: {
									userId: assigneeId,
									taskIds,
									data: {
										role: TaskMemberRole.Creator,
									},
								},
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
});
