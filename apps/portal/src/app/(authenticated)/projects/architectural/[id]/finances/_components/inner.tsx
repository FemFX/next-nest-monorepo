'use client';

import {
	PaymentsTable,
	transformPayments,
} from '@/components/(payments)/table';
import { useGetPaymentStages } from '@manage-easy/sdk/hooks/paymentStages';
import dayjs from 'dayjs';

export const TransactionsPageInner = ({
	architecturalProjectId,
}: { architecturalProjectId: number }) => {
	const { data: paymentStages } = useGetPaymentStages(
		{ architecturalProjectId },
		{
			query: {
				select: (data) => transformPayments(data),
			},
		},
	);

	return (
		<PaymentsTable
			architecturalProjectId={architecturalProjectId}
			data={(paymentStages ?? []).sort(
				(a, b) =>
					dayjs(a.date, 'DD.MM.YYYY').valueOf() -
					dayjs(b.date, 'DD.MM.YYYY').valueOf(),
			)}
			showFooter
		/>
	);
};
