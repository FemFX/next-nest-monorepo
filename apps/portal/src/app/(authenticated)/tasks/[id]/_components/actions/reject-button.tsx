import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { CircleXmark } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';

const RejectModal = dynamicComponent(() =>
	import('@/app-configuration/modals/reject-task').then((e) => e.RejectModal),
);

export function RejectButton({ taskId }: { taskId: number }) {
	return (
		<Button
			onClick={() => NiceModal.show(RejectModal, { taskId })}
			size="m"
			view="outlined-danger"
		>
			<Icon data={CircleXmark} />
			Отклонить
		</Button>
	);
}
