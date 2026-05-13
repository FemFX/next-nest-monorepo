'use client';

import { WithEmptyScreen } from '@/components/ui/empty-screen';
import { LinkButton } from '@/components/ui/link-button';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { CircleCheck, CircleXmark, Clock } from '@gravity-ui/icons';
import { Snapshot } from '@gravity-ui/illustrations';
import { Icon, Label, Text, useMobile } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { useGetPlanPayments } from '@manage-easy/sdk/hooks/planPayments';
import { ScrollArea } from '@manage-easy/ui';
import { SingleWidget } from '@manage-easy/ui';
import { formatDateDefault } from '@manage-easy/utils';

const PlanPaymentModal = dynamicComponent(() =>
	import('@/app-configuration/modals/plan-payment').then(
		(e) => e.PlanPaymentModal,
	),
);

function PaymentsWidgetCard({
	title,
	date,
	isPaid,
	onClick,
	link,
}: {
	title: string;
	date: Date | null;
	isPaid: boolean;
	onClick: () => void;
	link?: string;
}) {
	return (
		<div
			onClick={onClick}
			onKeyDown={onClick}
			className="cursor-pointer border-b border-black/10 px-[20px] py-[14px]"
		>
			<div className="mb-2 flex items-center justify-between">
				<Text className="font-medium" variant="subheader-2">
					{title}
				</Text>
			</div>
			<div className="flex items-center gap-[16px]">
				<div className="flex items-center gap-[4px]">
					<Icon className="text-black/50!" data={Clock} />
					<Text className="text-black/70!" variant="body-2">
						{date ? formatDateDefault(date) : EmptyColumnSymbol}
					</Text>
				</div>
				<div className="flex items-center gap-[8px]">
					<Label
						className="py-1.5"
						theme={isPaid ? 'success' : 'danger'}
						icon={isPaid ? <CircleCheck /> : <CircleXmark />}
					>
						{isPaid ? 'Оплачено' : 'Не оплачено'}
					</Label>
				</div>
			</div>
			{link && (
				<LinkButton
					className="mt-1"
					onClick={(e) => e.stopPropagation()}
					href={link}
				>
					Открыть
				</LinkButton>
			)}
		</div>
	);
}

export function ProjectPaymentsWidget({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	const isMobile = useMobile();

	const { data: planPayments } = useGetPlanPayments(
		{
			projectId,
		},
		{
			query: {
				select: (data) =>
					data.filter((e) => !!e.projectContractId || !!e.projectAgreementId),
			},
		},
	);

	return (
		<SingleWidget
			counter={planPayments?.length ?? 0}
			title="График платежей"
			// actions={
			// 	<CreatePlanPaymentButton
			// 		entityId={projectId}
			// 		entityType={PlanPaymentableEntity.Project}
			// 		hideText
			// 	/>
			// }
			className={className}
		>
			<WithEmptyScreen
				// action={
				// 	<CreatePlanPaymentButton
				// 		entityId={projectId}
				// 		entityType={PlanPaymentableEntity.Project}
				// 	/>
				// }
				title="Пока что здесь ничего нет"
				description="Тут будут платежи по договору и доп. соглашениям"
				className="h-[400px]"
				isEmpty={planPayments?.length === 0}
				cover={<Snapshot height={150} width={isMobile ? 150 : undefined} />}
			>
				<ScrollArea className="h-[400px]">
					{planPayments?.map((item) => (
						<PaymentsWidgetCard
							key={item.id}
							onClick={() => NiceModal.show(PlanPaymentModal, { item })}
							date={item.date ? new Date(item.date) : null}
							title={item.title}
							isPaid={item.isPaid}
							link={`/finances/plan-payments/${item.id}`}
						/>
					))}
				</ScrollArea>
			</WithEmptyScreen>
		</SingleWidget>
	);
}
