import { PlanPaymentsDataTable } from '@/app-configuration/data-tables/plan-payments';
import { Layout } from '@/components/layout';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Этапы оплат',
};

export default async function PlanPaymentsPage() {
	return (
		<Layout
			navBar={{
				title: 'Этапы оплаты',
				top: {
					right: (
						<div className="flex gap-2">
							{/*<CreatePlanPaymentButton*/}
							{/*	title="Новый этап оплаты ( по проекту )"*/}
							{/*	entityType={PlanPaymentableEntity.Project}*/}
							{/*/>*/}
							{/*<CreatePlanPaymentButton*/}
							{/*	title="Новый этап оплаты ( по арх. проекту )"*/}
							{/*	entityType={PlanPaymentableEntity.ArchitecturalProject}*/}
							{/*/>*/}
						</div>
					),
					search: true,
				},
			}}
		>
			<PlanPaymentsDataTable />
		</Layout>
	);
}
