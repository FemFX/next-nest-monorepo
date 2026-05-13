import { useState } from 'react';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { DatePicker } from '@gravity-ui/date-components';
import { dateTime } from '@gravity-ui/date-utils';
import { Button } from '@gravity-ui/uikit';
import { useUpdateTasks } from '@manage-easy/sdk/hooks/tasks';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const ChangeTasksDeadlineDialog = NiceModal.create<{
	taskIds: number[];
}>(({ taskIds }) => {
	const modal = useModal();
	const [dueDate, setDueDate] = useState<undefined | Date>(undefined);

	const { mutateAsync: bulkUpdate, isPending } = useUpdateTasks({
		mutation: {
			onSuccess: async () => {
				setDueDate(undefined);
				await modal.hide();
			},
		},
	});

	return (
		<BaseDialogWrapper title="Сменить дедлайн задач" size="s">
			<DatePicker
				value={dueDate ? dateTime({ input: dueDate }) : undefined}
				onUpdate={(e) => setDueDate(e?.toDate() ?? undefined)}
				name="deadline"
				className="w-full"
				size="l"
			/>
			<div className="mt-4 flex items-center justify-end gap-4 pb-[10px]">
				<Button
					view="action"
					size="l"
					onClick={async () => {
						await bulkUpdate({ data: { ids: taskIds, data: { dueDate } } });
					}}
					loading={isPending}
				>
					Сохранить
				</Button>
			</div>
		</BaseDialogWrapper>
	);
});
