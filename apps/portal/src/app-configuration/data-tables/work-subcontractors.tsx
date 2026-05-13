'use client';

import NiceModal from '@ebay/nice-modal-react';
import {
	DataTable,
	EmailColumn,
	PhoneColumn,
	UrlColumn,
} from '@manage-easy/data-table';
import { useGetWorkSubcontractors } from '@manage-easy/sdk/hooks/workSubcontractors';
import {
	CounterpartyType,
	SubcontractorOnWorkEntity,
} from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';

import { CounterpartyCategoryLabel } from '@/app/(authenticated)/counterparties/[id]/_components/counterparty-category-label';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { Briefcase, Eye, Layers, Person, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { useRouter } from 'next/navigation';

const EditSubcontractorOnWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-work-subcontractor').then(
		(e) => e.EditSubcontractorOnWorkModal,
	),
);
const DeleteSubcontractorOnWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-work-subcontractor').then(
		(e) => e.DeleteSubcontractorOnWorkModal,
	),
);

export function SubcontractorOnWorksDataTable({ workId }: { workId: number }) {
	const { data, isLoading } = useGetWorkSubcontractors(workId);
	const router = useRouter();

	return (
		<DataTable
			gridId="subcontractors-on-works"
			loading={isLoading}
			getRowId={(row) => `${row.data.workId}-${row.data.subcontractorId}`}
			actions={(row) => [
				{
					text: 'Открыть',
					iconStart: <Icon data={Eye} size={15} />,
					action: () => router.push(routes.counterparty(row.subcontractor.id)),
				},
				{
					id: 'delete',
					text: 'Удалить',
					theme: 'danger' as const,
					iconStart: <Icon data={TrashBin} size={15} />,
					action: () =>
						NiceModal.show(DeleteSubcontractorOnWorkModal, {
							workId,
							subcontractorId: row.subcontractor.id,
						}),
				},
			]}
			data={data ?? []}
			columns={[
				{
					field: 'subcontractor.title',
					headerName: 'Поставщик',
					cellRenderer: ({ data }: { data: SubcontractorOnWorkEntity }) => (
						<Link
							href={routes.counterparty(data.subcontractor.id)}
							className="flex items-center gap-2"
						>
							<Icon
								data={
									data.subcontractor.type === CounterpartyType.LegalEntity
										? Layers
										: data.subcontractor.type ===
												CounterpartyType.IndividualEntrepreneur
											? Briefcase
											: Person
								}
							/>
							{data.subcontractor.title}
							{data.subcontractor.categories.map((c) => (
								<CounterpartyCategoryLabel category={c} key={c} />
							))}
						</Link>
					),
				},
				{
					field: 'unitPrice',
					headerName: 'Стоимость, ед',
					cellRenderer: ({ data }: { data: SubcontractorOnWorkEntity }) =>
						data.unitPrice ? formatPrice(data.unitPrice) : undefined,
				},
				{
					field: 'subcontractor.inn',
					headerName: 'ИНН',
				},
				{
					field: 'subcontractor.email',
					headerName: 'Email',
					cellRenderer: EmailColumn,
				},
				{
					field: 'subcontractor.phone',
					headerName: 'Телефон',
					cellRenderer: PhoneColumn,
				},
				{
					field: 'subcontractor.website',
					headerName: 'Веб-сайт',
					cellRenderer: UrlColumn,
				},
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					return NiceModal.show(EditSubcontractorOnWorkModal, {
						subcontractorOnWork: event.data,
					});
				}
			}}
		/>
	);
}
