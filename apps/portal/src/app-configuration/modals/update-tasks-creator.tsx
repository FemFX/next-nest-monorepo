import { useState } from 'react';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';
import { useUpdateTaskMembers } from '@manage-easy/sdk/hooks/taskMembers';
import { TaskMemberRole } from '@manage-easy/sdk/types';

import { UserSelect } from '@/app-configuration/form-controls/user';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const ChangeTasksCreatorDialog = NiceModal.create<{ taskIds: number[] }>(
	({ taskIds }) => {
		const modal = useModal();
		const [creatorId, setCreatorId] = useState<number | null>(null);

		const { mutateAsync: bulkUpdate, isPending } = useUpdateTaskMembers({
			mutation: {
				onSuccess: async () => {
					setCreatorId(null);
					await modal.hide();
				},
			},
		});

		return (
			<BaseDialogWrapper title="Сменить постановщика задач" size="s">
				<UserSelect value={creatorId} onUpdate={setCreatorId} />
				<div className="mt-4 flex items-center justify-end gap-4 pb-[10px]">
					<Button
						view="action"
						size="l"
						disabled={!creatorId}
						onClick={async () => {
							if (creatorId) {
								await bulkUpdate({
									data: {
										userId: creatorId,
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
	},
);
