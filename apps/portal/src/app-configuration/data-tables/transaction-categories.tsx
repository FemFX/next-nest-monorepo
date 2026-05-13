'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { DataTable } from '@manage-easy/data-table';
import { SelectFilter } from '@manage-easy/data-table';
import { useGetFinancialArticles } from '@manage-easy/sdk/hooks/financialArticles';
import type { TransactionType } from '@manage-easy/sdk/types';
import { useRouter } from 'next/navigation';

import { TransactionCategoriesCollectionWrapper } from '@/app-configuration/collection-wrappers/transaction-category-collection-wrapper';
import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { TransactionKindLabel } from '@/app-configuration/labels/transaction-category';
import { transactionKindOptions } from '@/app-configuration/mappers/transaction-kind';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';

const DeleteTransactionCategoryDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-transaction-category').then(
		(e) => e.DeleteTransactionCategoryDialog,
	),
);

export function TransactionCategoriesDataTable({
	type,
}: {
	type?: TransactionType;
}) {
	const router = useRouter();
	const ability = useAbility();

	const { data, isLoading } = useGetFinancialArticles({ type });

	return (
		<TransactionCategoriesCollectionWrapper
			isEmpty={!isLoading && data?.length === 0}
		>
			<DataTable
				gridId="transaction-categories"
				loading={isLoading}
				data={data ?? []}
				getRowId={(row) => row.data.id.toString()}
				actions={(row) => [
					{
						text: 'Открыть',
						iconStart: <Icon data={Eye} size={15} />,
						action: () => router.push(routes.financeCategory(row.id)),
					},
					{
						action: () =>
							NiceModal.show(DeleteTransactionCategoryDialog, {
								transactionCategoryId: row.id,
							}),
						iconStart: <Icon data={TrashBin} size={15} />,
						text: 'Удалить',
						theme: 'danger' as const,
						hidden: !ability.can('delete', 'FinancialArticle'),
					},
				]}
				columns={[
					{
						field: 'title',
						headerName: 'Название',
						minWidth: 300,
						getQuickFilterText: ({ value }) => value,
					},
					{ field: 'description', headerName: 'Описание', minWidth: 450 },
					{
						field: 'kind',
						headerName: 'Вид деятельности',
						cellRenderer: TransactionKindLabel,
						minWidth: 100,
						filter: SelectFilter(
							'kind',
							'Вид деятельности',
							transactionKindOptions,
						),
					},
					...defaultMetaColumns,
				]}
				onRowDoubleClicked={(event) => {
					if (event.data) {
						router.push(routes.financeCategory(event.data.id));
					}
				}}
			/>
		</TransactionCategoriesCollectionWrapper>
	);
}
