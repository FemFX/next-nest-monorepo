import NiceModal from '@ebay/nice-modal-react';
import { EditableDefinitionList } from '@manage-easy/editable-fields';
import type { PlanPaymentEntity } from '@manage-easy/sdk/types';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const PlanPaymentModal = NiceModal.create<{
	item: PlanPaymentEntity;
}>(({ item }) => {
	return (
		<BaseDialogWrapper title="Этап оплаты" size="s">
			<EditableDefinitionList
				entity={item}
				onSave={async () => {}}
				items={[
					{ name: 'Сумма', content: formatPrice(item.amount) },
					{ name: 'Описание', content: item.description },
					{
						name: 'Дата',
						content: formatDateDefault(item.date),
					},
					{
						name: 'Оплачен?',
						content: item.isPaid ? 'Да' : 'Нет',
					},
					{
						name: 'Оплаченная сумма',
						content: formatPrice(item.paidAmount),
					},
					{
						name: 'Дата создания',
						content: formatDateDefault(item.createdAt),
					},
				]}
			/>
		</BaseDialogWrapper>
	);
});
