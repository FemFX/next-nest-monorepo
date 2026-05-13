import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Dialog, useMobile } from '@gravity-ui/uikit';
import { useForm } from '@manage-easy/hook-forms';
import { StorageList } from '../lists/storage-list';

export const StorageSearchDialog = NiceModal.create<{
	onSuccess?: () => void;
	workId: number;
	projectId: number;
	defaultValue: Date;
}>(() => {
	const modal = useModal();
	const isMobile = useMobile();
	const form = useForm<{ title: string }>({
		defaultValues: {
			title: '',
		},
	});

	return (
		<Dialog
			open={modal.visible}
			onClose={modal.hide}
			hasCloseButton={false}
			size={isMobile ? undefined : 'm'}
		>
			<StorageList name="title" control={form.control} onSuccess={modal.hide} />
		</Dialog>
	);
});
