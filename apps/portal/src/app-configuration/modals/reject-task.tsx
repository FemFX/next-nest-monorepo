import { useState } from 'react';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button, TextArea } from '@gravity-ui/uikit';
import { TaskStatus } from '@manage-easy/sdk/types';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { useUpdateStatus } from '@/app/(authenticated)/tasks/[id]/_components/hooks/use-update-status';

export const RejectModal = NiceModal.create<{ taskId: number }>(
	({ taskId }) => {
		const [rejectReason, setRejectReason] = useState('');

		const { updateTaskStatus } = useUpdateStatus(taskId, {
			onSuccess: () => modal.hide(),
		});

		const modal = useModal();

		return (
			<BaseDialogWrapper title="Укажите причину отказа" size="s">
				<div className="flex flex-col gap-4">
					<TextArea
						value={rejectReason}
						onChange={(e) => setRejectReason(e.target.value)}
					/>
					<div className="flex items-center justify-end gap-4 pb-[10px]">
						<Button size="l" onClick={modal.hide} className="min-w-[128px]">
							Отмена
						</Button>
						<Button
							size="l"
							type="submit"
							view="action"
							className="min-w-[128px]"
							onClick={async () => {
								await updateTaskStatus(TaskStatus.InProgress, rejectReason);
								await modal.hide();
							}}
						>
							Отправить
						</Button>
					</div>
				</div>
			</BaseDialogWrapper>
		);
	},
);
