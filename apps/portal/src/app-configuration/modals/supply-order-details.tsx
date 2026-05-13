import { SupplyOrderStatusLabel } from '@/app-configuration/labels/supply-order-status';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Pencil } from '@gravity-ui/icons';
import { Icon, Select, Table, Text } from '@gravity-ui/uikit';
import { Tabs } from '@gravity-ui/uikit/legacy';
import {
	DatePickerEditableField,
	EditableDefinitionList,
	SelectEditableField,
	TextAreaEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import { useUpdateSupplyOrderItem } from '@manage-easy/sdk/hooks/supplyOrderItems';
import {
	useGetSupplyOrder,
	useUpdateSupplyOrder,
} from '@manage-easy/sdk/hooks/supplyOrders';
import {
	CounterpartyCategory,
	SupplyOrderEntity,
	SupplyOrderItemEntity,
	SupplyOrderStatus,
} from '@manage-easy/sdk/types';
import { Show } from '@manage-easy/ui';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { useCallback, useState } from 'react';
import { CounterpartyEditableField } from '../editable-fields/counterparty';
import { supplyOrderStatusOptions } from '../mappers/supply-order-status';

const UpdateSupplyOrderItemModal = dynamicComponent(() =>
	import('./update-supply-order-item').then(
		(e) => e.UpdateSupplyOrderItemModal,
	),
);

type Tab = 'resources' | 'production' | 'payments' | 'info';

type FormState = SupplyOrderEntity;

export const OrderModal = NiceModal.create<{
	orderId: number;
}>(({ orderId }) => {
	const { data } = useGetSupplyOrder(orderId);

	const { mutateAsync: updateOrder, isPending } = useUpdateSupplyOrder();
	const [tab, setTab] = useState<Tab>('info');
	const resources = (data?.items as SupplyOrderItemEntity[]) ?? [];

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateOrder({
				id: orderId,
				data: {
					deliveryDate: values.deliveryDate,
					productionStartDate: values.productionStartDate,
					productionEndDate: values.productionEndDate,
					comment: values.comment ?? undefined,
					status: values.status,
					supplierId: values.supplierId,
				},
			});
		},
		[orderId, updateOrder],
	);

	return (
		<BaseDialogWrapper title="Детали заказа">
			<Tabs
				className="mt-[-10px]!"
				activeTab={tab}
				onSelectTab={(e) => setTab(e as Tab)}
				items={[
					{ id: 'info', title: 'Информация' },
					{ id: 'resources', title: 'Ресурсы' },
					// { id: 'payments', title: 'Платежи' },
				]}
			/>
			<div className="mt-5 flex flex-col gap-2">
				<Show when={tab === 'info'}>
					{data && (
						<EditableDefinitionList
							entity={data}
							onSave={onSave}
							isLoading={isPending}
							items={[
								{
									name: 'Название',
									content: data?.title,
									form: (
										<TextInputEditableField<FormState>
											path="title"
											name="title"
										/>
									),
									paths: ['title'],
								},
								{
									name: 'Статус',
									content: data?.status ? (
										<SupplyOrderStatusLabel value={data.status} />
									) : undefined,
									form: (
										<SelectEditableField<FormState>
											options={supplyOrderStatusOptions}
											path="status"
											name="status"
										/>
									),
									paths: ['status'],
								},
								{
									name: 'Дата доставки',
									content: data?.deliveryDate
										? formatDateDefault(data.deliveryDate)
										: undefined,
									form: (
										<DatePickerEditableField<FormState>
											path="deliveryDate"
											name="deliveryDate"
										/>
									),
									paths: ['deliveryDate'],
								},
								{
									name: 'Комментарий',
									content: data?.comment,
									form: (
										<TextAreaEditableField<FormState>
											path="comment"
											name="comment"
										/>
									),
									paths: ['comment'],
								},
								{
									name: 'Поставщик',
									content:
										data.supplierTitle && data.supplierId ? (
											<Link href={routes.counterparty(data.supplierId)}>
												{data.supplierTitle}
											</Link>
										) : undefined,
									form: (
										<CounterpartyEditableField<FormState>
											categories={[CounterpartyCategory.Supplier]}
											path="supplierId"
											name="supplierId"
										/>
									),
									paths: ['supplierId'],
								},
								{
									name: 'Проект',
									content: (
										<Link href={routes.constructionProject(data.projectId)}>
											{data.projectTitle}
										</Link>
									),
								},
							]}
							className="mb-[12px]"
						/>
					)}
					<Text variant="subheader-1">Прочее</Text>
					{data && (
						<EditableDefinitionList
							className="mb-[12px]"
							entity={data}
							onSave={onSave}
							isLoading={isPending}
							items={[
								{
									name: 'Дата создания',
									content: data?.createdAt
										? formatDateDefault(data.createdAt)
										: undefined,
								},
							]}
						/>
					)}
				</Show>
				<Show when={tab === 'resources'}>
					{/* <Text variant="subheader-1">Ресурсы</Text> */}
					<ResourcesTable
						resources={resources}
						status={data?.status ?? SupplyOrderStatus.InProgress}
					/>
				</Show>
				{/* <Show when={tab === 'payments'}>
					<PaymentsTab orderId={orderId} />
				</Show> */}
			</div>
		</BaseDialogWrapper>
	);
});

type AcceptingType = 'accepted' | 'not-accepted' | 'accepted-partial';

function ResourcesTable({
	status,
	resources,
}: {
	resources: SupplyOrderItemEntity[];
	status: SupplyOrderStatus;
}) {
	return (
		<Table
			className="border"
			data={[
				...resources.map((resource) => ({
					...resource,
					amount: resource.volume * resource.unitPrice,
				})),
				{
					title: '',
					unitPrice: undefined,
					quantity: undefined,
					volume: undefined,
					amount: resources.reduce((s, r) => s + r.volume * r.unitPrice, 0),
					comment: '',
				},
			]}
			columns={[
				{ id: 'title', name: 'Название', template: ({ title }) => title },
				{
					id: 'unitPrice',
					name: 'Цена, ед.',
					template: ({ unitPrice }) =>
						unitPrice ? formatPrice(unitPrice) : undefined,
				},
				{
					id: 'quantity',
					name: 'Объем',
					template: ({ volume }) =>
						volume ? (
							<div className="flex items-center">{volume.toFixed(2)}</div>
						) : undefined,
				},
				{
					id: 'amount',
					name: 'Стоимость',
					template: ({ amount }) => formatPrice(amount),
				},
				{
					id: 'comment',
					name: 'Примечание',
					template: ({ comment }) => comment,
				},
				// {
				// 	id: 'acceptedAt',
				// 	name: 'Принято',
				// 	template: ({ id, acceptedAt, orderedQuantity, quantity }) => {
				// 		if (status === SupplyOrderStatus.InProgress) {
				// 			return undefined;
				// 		}
				// 		return (
				// 			<AcceptingSelect
				// 				id={id}
				// 				status={status}
				// 				acceptedAt={acceptedAt}
				// 				orderedQuantity={orderedQuantity}
				// 				quantity={quantity}
				// 			/>
				// 		);
				// 	},
				// },
				// ...(status === SupplyOrderStatus.InProgress ||
				// status === SupplyOrderStatus.Done
				// 	? []
				// 	: [
				// 			{
				// 				id: 'actions',
				// 				name: '',
				// 				// template: (data) => <DropdownMenu items={[]} />,
				// 			},
				// 		]),
			]}
		/>
	);
}

// function PaymentsTab({ orderId }: { orderId: number }) {
// 	const { data: planPayments } = useGetPlanPayments(
// 		{ orderId },
// 		{
// 			query: {
// 				select: (data) => transformPayments(data, true),
// 			},
// 		},
// 	);

// 	return (
// 		<>
// 			<PaymentsTable
// 				className="border"
// 				description="Тут будут плановые и фактические платежи по заказу"
// 				data={planPayments ?? []}
// 			/>
// 			<div className="flex justify-end py-[12px]">
// 				<div className="flex items-center gap-[16px]">
// 					<CreatePlanPaymentButton
// 						orderId={orderId}
// 						size="m"
// 						type={PlanPaymentType.Outcome}
// 					/>
// 				</div>
// 			</div>
// 		</>
// 	);
// }

function AcceptingSelect({
	id,
	acceptedAt,
	orderedQuantity,
	quantity,
	status,
}: {
	id: number;
	acceptedAt: Date;
	orderedQuantity: number;
	quantity: number;
	status: SupplyOrderStatus;
}) {
	const [type, setType] = useState<AcceptingType>(
		acceptedAt
			? orderedQuantity === quantity
				? 'accepted'
				: 'accepted-partial'
			: 'not-accepted',
	);
	const { mutateAsync: updateSupplyOrderItem } = useUpdateSupplyOrderItem();
	const showModal = () =>
		NiceModal.show(UpdateSupplyOrderItemModal, {
			itemId: id,
			maxQuantity: quantity,
			onReject: () => {
				setType(
					type === 'accepted-partial' ? 'accepted-partial' : 'not-accepted',
				);
			},
		});
	return (
		<div className="flex items-center gap-1">
			<Select
				multiple={false}
				value={[type]}
				disabled={
					status === SupplyOrderStatus.Done ||
					(acceptedAt && orderedQuantity === quantity)
				}
				onUpdate={(e) => {
					setType(e[0] as AcceptingType);
					if (e[0] === 'accepted') {
						updateSupplyOrderItem({
							id,
							data: {
								volume: quantity,
							},
						});
					} else if (e[0] === 'accepted-partial') {
						showModal();
					} else {
						updateSupplyOrderItem({
							id,
							data: {
								volume: 0,
							},
						});
					}
				}}
				options={[
					{ content: 'Не принят', value: 'not-accepted' },
					{ content: 'Полностью', value: 'accepted' },
					{ content: 'Не полностью', value: 'accepted-partial' },
				]}
			/>
			{type === 'accepted-partial' && (
				<button type="button" onClick={showModal}>
					<Icon data={Pencil} />
				</button>
			)}
		</div>
	);
}
