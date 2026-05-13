import { transactionsService } from '@manage-easy/sdk/axios';
import { AttachmentableEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

import { AttachmentsSection } from '@/components/(attachments)/attachments-section';

import { CashFlowsView } from '@/app/(authenticated)/finances/operations/[id]/_components/cashFlows';
import { Card } from '@/components/ui/card';
import { TransactionInnerPage } from './_components/inner';
import { TransactionNavBar } from './_components/transaction-nav-bar';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return transactionsService
		.getTransaction(Number(id))
		.then(({ data: { title } }) => ({ title }))
		.catch(() => ({}));
}

export default async function TransactionPage({ params }: { params: Params }) {
	const { id } = await params;
	const transactionId = Number(id);

	return (
		<>
			<TransactionNavBar transactionId={transactionId} pathname="" />
			<ScrollArea className="h-full">
				<div className="flex flex-col gap-[24px]">
					<Card view="raised" className="px-[24px] py-[20px]">
						<TransactionInnerPage id={transactionId} />
					</Card>
					<Card
						view="raised"
						className="relative flex flex-col size-full overflow-hidden px-[24px] py-[20px]"
					>
						<CashFlowsView transactionId={transactionId} />
					</Card>
					<Card view="raised" className="px-[24px] py-[20px]">
						<AttachmentsSection
							entity={AttachmentableEntity.Transaction}
							entityId={transactionId}
						/>
					</Card>
				</div>
			</ScrollArea>
		</>
	);
}
