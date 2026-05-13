'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { DataTable } from '@manage-easy/data-table';
import { useRouter } from 'next/navigation';

import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { cn } from '@manage-easy/cn';
import { useGetFinancialAccounts } from '@manage-easy/sdk/hooks/financialAccounts';
import { FinancialAccountType } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';

const DeleteBankAccountDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-bank-account').then(
		(e) => e.DeleteBankAccountDialog,
	),
);

export function BankFinanceDataTable({
	view = 'imprest-fund',
	type,
}: {
	view?: 'default' | 'imprest-fund';
	type?: FinancialAccountType;
}) {
	const { data, isLoading } = useGetFinancialAccounts({ type });

	const router = useRouter();
	const ability = useAbility();

	return (
		<DataTable
			gridId={
				view === 'imprest-fund' ? 'imprest-fund-accounts' : 'finance-accounts'
			}
			loading={isLoading}
			getRowId={(row) => row.data.id.toString()}
			data={data ?? []}
			actions={(row) => [
				{
					text: 'Открыть',
					iconStart: <Icon data={Eye} size={15} />,
					action: () => router.push(routes.financeAccount(row.id)),
				},
				{
					action: () =>
						NiceModal.show(DeleteBankAccountDialog, { bankAccountId: row.id }),
					iconStart: <Icon data={TrashBin} size={15} />,
					text: 'Удалить',
					theme: 'danger' as const,
					hidden: !ability.can('delete', 'FinancialAccount'),
				},
			]}
			columns={[
				{
					field: 'title',
					headerName: 'Счет',
					// width: 300,
					getQuickFilterText: ({ value }) => value,
				},
				{
					field: 'currentBalance',
					headerName: 'Текущий баланс',
					cellRenderer: ({ value }: { value: number }) => (
						<span
							className={cn('font-bold', {
								'text-green-500': value > 0,
								'text-red-500': value < 0,
							})}
						>
							{formatPrice(value)}
						</span>
					),
				},
				{
					field: 'number',
					headerName: 'Номер счета',
					// width: 150,
					getQuickFilterText: ({ value }) => value,
				},
				{
					field: 'bankName',
					headerName: 'Банк',
					// width: 320
				},
				{
					field: 'bankCode',
					headerName: 'БИК',
					// width: 120
				},
				...defaultMetaColumns,
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					router.push(routes.financeAccount(event.data.id));
				}
			}}
		/>
	);
}
