import NiceModal from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { Table } from '@gravity-ui/uikit';
import { Tabs } from '@gravity-ui/uikit/legacy';
import {
	DatePickerEditableField,
	EditableDefinitionList,
	SelectEditableField,
	TextAreaEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetWorkAct,
	useUpdateWorkAct,
} from '@manage-easy/sdk/hooks/workActs';
import { WorkActEntity, WorkActItemEntity } from '@manage-easy/sdk/types';
import { Show } from '@manage-easy/ui';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { useCallback, useState } from 'react';
import {
	workActStatusMapper,
	workActStatusOptions,
} from '../mappers/work-act-status';

type Tab = 'works-requests' | 'plan-payments' | 'info';

type FormState = WorkActEntity;

export const WorkActModal = NiceModal.create<{
	actId: number;
}>(({ actId }) => {
	const { data } = useGetWorkAct(actId);
	const { mutateAsync: updateWorkAct, isPending } = useUpdateWorkAct();
	const [tab, setTab] = useState<Tab>('info');

	const works = (data?.items as WorkActItemEntity[]) ?? [];

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateWorkAct({
				id: actId,
				data: values,
			});
		},
		[actId, updateWorkAct],
	);

	return (
		<BaseDialogWrapper title="Детали назначения субподряда на работу">
			<Tabs
				className="mt-[-10px]!"
				activeTab={tab}
				onSelectTab={(e) => setTab(e as Tab)}
				items={[
					{ id: 'info', title: 'Информация' },
					{ id: 'works-requests', title: 'Работы' },
					// { id: 'plan-payments', title: 'Платежи' },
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
									content: data.title,
								},
								{
									name: 'Статус',
									content: workActStatusMapper[data.status],
									form: (
										<SelectEditableField<FormState>
											options={workActStatusOptions}
											path="status"
										/>
									),
									paths: ['status'],
								},
								{
									name: 'Примечание',
									content: data.comment,
									form: (
										<TextAreaEditableField<FormState>
											path="comment"
											placeholder="Введите описание"
										/>
									),
									paths: ['comment'],
								},
								{
									name: 'Дата',
									content: data.date ? formatDateDefault(data.date) : undefined,
									form: <DatePickerEditableField<FormState> path="date" />,
									paths: ['date'],
								},
								{
									name: 'Создан',
									content: formatDateDefault(data.createdAt),
								},
								{
									name: 'Обновлен',
									content: formatDateDefault(data.updatedAt),
								},
							]}
						/>
					)}
				</Show>
				<Show when={tab === 'works-requests'}>
					<WorksTable works={works} />
				</Show>

				{/* <Show when={tab === 'plan-payments'}>
					<PaymentsTab workActId={actId} />
				</Show> */}
			</div>
		</BaseDialogWrapper>
	);
});

// function PaymentsTab({ workActId }: { workActId: number }) {
// 	const { data: planPayments } = useGetPlanPayments(
// 		{ workActId },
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
// 			<div className="flex py-[12px]">
// 				<CreatePlanPaymentButton
// 					workActId={workActId}
// 					size="m"
// 					type={PlanPaymentType.Outcome}
// 				/>
// 			</div>
// 		</>
// 	);
// }

function WorksTable({
	works,
}: {
	works: WorkActItemEntity[];
}) {
	return (
		<Table
			className="border"
			data={works}
			columns={[
				{ id: 'title', name: 'Название', template: ({ title }) => title },
				{
					id: 'comment',
					name: 'Примечание',
					template: ({ comment }) => comment,
				},

				{
					id: 'amount',
					name: 'Сумма',
					template: ({ amount }) => formatPrice(amount),
				},
			]}
		/>
	);
}
