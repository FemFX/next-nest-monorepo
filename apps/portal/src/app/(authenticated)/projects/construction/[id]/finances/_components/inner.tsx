'use client';

import { CreatePaymentStageButton } from '@/app-configuration/create-buttons/create-payment-stage-button';
import {
	PaymentsTable,
	transformPayments,
} from '@/components/(payments)/table';
import { Card, Text } from '@gravity-ui/uikit';
import { useGetPaymentStages } from '@manage-easy/sdk/hooks/paymentStages';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import dayjs from 'dayjs';

export const TransactionsPageInner = ({ projectId }: { projectId: number }) => {
	const { data: counterpartyId } = useGetProject(projectId, {
		query: {
			select: (data) => data.client?.id,
		},
	});
	const { data: paymentStages } = useGetPaymentStages(
		{ projectId },
		{
			query: {
				select: (data) => transformPayments(data),
			},
		},
	);

	return (
		<div className="flex w-full flex-col gap-4">
			<Card view="raised" className="py-4">
				<div className="flex w-full flex-col justify-between gap-2 px-[20px] sm:flex-row sm:items-center">
					<Text variant="subheader-3">Этапы оплаты</Text>

					<CreatePaymentStageButton size="m" projectId={projectId} />
				</div>
			</Card>

			<PaymentsTable
				projectId={projectId}
				counterpartyId={counterpartyId}
				data={(paymentStages ?? []).sort(
					(a, b) =>
						dayjs(a.date, 'DD.MM.YYYY').valueOf() -
						dayjs(b.date, 'DD.MM.YYYY').valueOf(),
				)}
				showFooter
			/>
		</div>
	);
};
