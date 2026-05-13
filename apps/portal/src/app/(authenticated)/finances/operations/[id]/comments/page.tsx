import { transactionsService } from '@manage-easy/sdk/axios';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

import { TransactionNavBar } from '../_components/transaction-nav-bar';
import { TransactionCommentsView } from './_components/inner';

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
			<TransactionNavBar
				transactionId={transactionId}
				pathname="comments"
				selectedTab="comments"
			/>
			<ScrollArea className="h-full">
				<div className="flex flex-col gap-[24px] rounded-[12px] bg-white px-[24px] py-[20px]">
					<TransactionCommentsView id={transactionId} />
				</div>
			</ScrollArea>
		</>
	);
}
