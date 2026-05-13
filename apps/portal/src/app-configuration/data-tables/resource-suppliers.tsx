'use client';

import NiceModal from '@ebay/nice-modal-react';
import { DataTable, EmailColumn, PhoneColumn } from '@manage-easy/data-table';
import { UrlColumn } from '@manage-easy/data-table';
import { useGetResourceSuppliers } from '@manage-easy/sdk/hooks/resourceSuppliers';
import {
	CounterpartyType,
	SupplierOnResourceEntity,
} from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';

import { CounterpartyCategoryLabel } from '@/app/(authenticated)/counterparties/[id]/_components/counterparty-category-label';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { Briefcase, Eye, Layers, Person, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { useRouter } from 'next/navigation';

const DeleteResourceSuppliersModal = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-resource-suppliers').then(
		(e) => e.DeleteResourceSuppliersModal,
	),
);
const EditSupplierOnResourceModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-resource-supplier').then(
		(e) => e.EditSupplierOnResourceModal,
	),
);

export function SupplierOnResourcesDataTable({
	resourceId,
}: {
	resourceId: number;
}) {
	const { data, isLoading } = useGetResourceSuppliers(resourceId);
	const router = useRouter();

	return (
		<DataTable
			gridId="suppliers-on-resources"
			loading={isLoading}
			getRowId={(row) => `${row.data.resourceId}-${row.data.supplierId}`}
			actions={(row) => [
				{
					text: 'Открыть',
					iconStart: <Icon data={Eye} size={15} />,
					action: () => router.push(routes.counterparty(row.supplier.id)),
				},
				{
					text: 'Удалить',
					theme: 'danger' as const,
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteResourceSuppliersModal, {
							resourceId,
							supplierId: row.supplier.id,
						}),
				},
			]}
			data={data ?? []}
			columns={[
				{
					field: 'supplier.title',
					headerName: 'Поставщик',
					cellRenderer: ({ data }: { data: SupplierOnResourceEntity }) => (
						<Link
							href={routes.counterparty(data.supplier.id)}
							className="flex items-center gap-2"
						>
							<Icon
								data={
									data.supplier.type === CounterpartyType.LegalEntity
										? Layers
										: data.supplier.type ===
												CounterpartyType.IndividualEntrepreneur
											? Briefcase
											: Person
								}
							/>
							{data.supplier.title}
							{data.supplier.categories.map((c) => (
								<CounterpartyCategoryLabel category={c} key={c} />
							))}
						</Link>
					),
				},
				{
					field: 'unitPrice',
					headerName: 'Стоимость, ед',
					cellRenderer: ({ data }: { data: SupplierOnResourceEntity }) =>
						data.unitPrice ? formatPrice(data.unitPrice) : undefined,
				},
				{ field: 'url', headerName: 'Ссылка', cellRenderer: UrlColumn },
				{
					field: 'supplier.inn',
					headerName: 'ИНН',
				},
				{
					field: 'supplier.email',
					headerName: 'Email',
					cellRenderer: EmailColumn,
				},
				{
					field: 'supplier.phone',
					headerName: 'Телефон',
					cellRenderer: PhoneColumn,
				},
				{
					field: 'supplier.website',
					headerName: 'Веб-сайт',
					cellRenderer: UrlColumn,
				},
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					return NiceModal.show(EditSupplierOnResourceModal, {
						supplierOnResource: event.data,
					});
				}
			}}
		/>
	);
}
