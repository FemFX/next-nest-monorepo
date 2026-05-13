import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { LayoutSplitColumns } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';

// import { SplitResourceForm } from '@/app-configuration/forms/split-resource-request-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

const SplitModal = NiceModal.create<{
	resourceId: number;
	maxQuantity: number;
}>(({ resourceId, maxQuantity }) => {
	const modal = useModal();

	// const { mutateAsync: splitResource, isPending } = useSplitResourceRequest({
	// 	mutation: {
	// 		onSuccess: modal.hide,
	// 	},
	// });

	return (
		<BaseDialogWrapper title="Разделить запрос ресурса">
			{/* <SplitResourceForm
				id={resourceId}
				maxQuantity={maxQuantity}
				isPending={isPending}
				onSubmit={(data) => splitResource({ data, id: resourceId })}
			/> */}
		</BaseDialogWrapper>
	);
});

export function SplitButton({
	id,
	maxQuantity,
}: {
	id: number;
	maxQuantity: number;
}) {
	return (
		<>
			<Button
				onClick={() =>
					NiceModal.show(SplitModal, { resourceId: id, maxQuantity })
				}
				size="xs"
			>
				<Icon data={LayoutSplitColumns} />
			</Button>
		</>
	);
}
