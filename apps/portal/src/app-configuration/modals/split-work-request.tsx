import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const SplitWorkRequestModal = NiceModal.create<{
	workId: number;
	maxQuantity: number;
}>(({ workId, maxQuantity }) => {
	const modal = useModal();

	// const { mutateAsync: splitResource, isPending } = useSplitWorkRequest({
	// 	mutation: {
	// 		onSuccess: modal.hide,
	// 	},
	// });

	return (
		<BaseDialogWrapper title="Разделить потребность работы">
			{/* <SplitWorkForm
				id={workId}
				maxQuantity={maxQuantity}
				isPending={false}
				onSubmit={() => {}}
				isPending={isPending}
				 onSubmit={(data) => splitResource({ data, id: workId })}
			/> */}
		</BaseDialogWrapper>
	);
});
