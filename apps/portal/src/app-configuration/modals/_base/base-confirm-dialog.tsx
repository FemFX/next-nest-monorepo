import { useModal } from '@ebay/nice-modal-react';
import { ConfirmDialog } from '@gravity-ui/components';

export function BaseConfirmDialog({
	isLoading,
	message,
	onSuccess,
}: {
	isLoading?: boolean;
	message: string;
	onSuccess: () => void;
}) {
	const modal = useModal();

	return (
		<ConfirmDialog
			title="Подтвердите действие"
			message={message}
			textButtonApply="Да"
			textButtonCancel="Нет"
			onClickButtonApply={onSuccess}
			onClickButtonCancel={modal.hide}
			propsButtonApply={{ loading: isLoading }}
			open={modal.visible}
			onClose={modal.hide}
		/>
	);
}
