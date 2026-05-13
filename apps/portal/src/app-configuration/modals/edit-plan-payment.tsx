import { PlanPaymentInnerPage } from '@/app/(authenticated)/finances/plan-payments/[id]/_components/inner';
import { AttachmentsSection } from '@/components/(attachments)/attachments-section';
import NiceModal from '@ebay/nice-modal-react';
import { AttachmentableEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const EditPlanPaymentModal = NiceModal.create<{
	paymentId: number;
}>(({ paymentId }) => {
	return (
		<BaseDialogWrapper size="l" title="Этапы платежей">
			<ScrollArea className="h-full">
				<div className="flex flex-col gap-[24px] rounded-[12px] bg-white px-[24px] py-[20px]">
					<PlanPaymentInnerPage id={paymentId} />
					<AttachmentsSection
						entity={AttachmentableEntity.PlanPayment}
						entityId={paymentId}
					/>
				</div>
			</ScrollArea>
		</BaseDialogWrapper>
	);
});
