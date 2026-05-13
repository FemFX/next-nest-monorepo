'use client';

import { useGetPlanPayments } from '@manage-easy/sdk/hooks/planPayments';
import { SingleWidget } from '@manage-easy/ui';

const PaymentChartInner = dynamic(() =>
	import('./payment-chart-inner').then((e) => e.PaymentChartInner),
);
import { PaymentsCollectionWrapper } from '@/app-configuration/collection-wrappers/payments-collection-wrapper';
import dynamic from 'next/dynamic';

export function FinanceChart({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	const { data: planPayments, isLoading } = useGetPlanPayments({
		projectId,
	});

	return (
		<SingleWidget className={className} title="Финансы">
			<PaymentsCollectionWrapper
				isEmpty={!isLoading && planPayments?.length === 0}
				illustrationHeight={150}
				illustrationWidth={150}
			>
				<PaymentChartInner />
			</PaymentsCollectionWrapper>
		</SingleWidget>
	);
}
