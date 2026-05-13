import { planPaymentsService } from '@manage-easy/sdk/axios';
import { AttachmentableEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

import { AttachmentsSection } from '@/components/(attachments)/attachments-section';

import { PlanPaymentLayout } from './_components/_layout';
import { PlanPaymentInnerPage } from './_components/inner';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return planPaymentsService
		.getPlanPayment(Number(id))
		.then(({ data: { title } }) => ({ title }))
		.catch(() => ({}));
}

export default async function PlanPaymentPage({ params }: { params: Params }) {
	const { id } = await params;
	const planPaymentId = Number(id);

	return (
		<PlanPaymentLayout planPaymentId={planPaymentId}>
			<ScrollArea className="h-full">
				<div className="flex flex-col gap-[24px] rounded-[12px] bg-white px-[24px] py-[20px]">
					<PlanPaymentInnerPage id={planPaymentId} />
					<AttachmentsSection
						entity={AttachmentableEntity.PlanPayment}
						entityId={planPaymentId}
					/>
				</div>
			</ScrollArea>
		</PlanPaymentLayout>
	);
}
