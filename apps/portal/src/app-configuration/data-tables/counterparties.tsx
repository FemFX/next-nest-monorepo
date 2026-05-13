'use client';

import NiceModal from '@ebay/nice-modal-react';
import { Briefcase, Eye, Layers, Person, TrashBin } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import {
	Actions,
	Column,
	DataTable,
	EmailColumn,
	PhoneColumn,
	UrlColumn,
} from '@manage-easy/data-table';
import { useGetCounterparties } from '@manage-easy/sdk/hooks/counterparties';
import { useRouter } from 'next/navigation';

import {
	defaultArchivedColumn,
	defaultMetaColumns,
} from '@/app-configuration/data-tables/base/default-meta-columns';
import { CounterpartyCategoryLabel } from '@/app/(authenticated)/counterparties/[id]/_components/counterparty-category-label';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import {
	CounterpartyCategory,
	CounterpartyEntity,
	CounterpartyType,
	GetCounterpartiesResponse,
} from '@manage-easy/sdk/types';
import { useQueryState } from 'nuqs';
import { parseAsStringEnum } from 'nuqs/server';
import { useCallback, useMemo } from 'react';
import { CounterpartiesCollectionWrapper } from '../collection-wrappers/counterparties-collection-wrapper';

const DeleteCounterpartyDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-counterparty').then(
		(e) => e.DeleteCounterpartyDialog,
	),
);

export function CounterpartiesDataTable() {
	const { data, isLoading } = useGetCounterparties({ isArchived: false });
	const [tab] = useQueryState(
		'view',
		parseAsStringEnum([
			...Object.values(CounterpartyCategory),
			'all',
		]).withDefault('all'),
	);

	const filteredData =
		tab === 'all'
			? (data ?? [])
			: (data ?? []).filter((item) =>
					item.categories.includes(
						(tab.charAt(0).toUpperCase() +
							tab.slice(1)) as CounterpartyCategory,
					),
				);

	return (
		<CounterpartiesCollectionWrapper
			isEmpty={!isLoading && filteredData?.length === 0}
		>
			<DataTableInner
				// key={`counterparties-${tab}`}
				id={`counterparties${tab === 'all' ? '' : `-${tab}`}`}
				data={filteredData}
				isLoading={isLoading}
			/>
		</CounterpartiesCollectionWrapper>
	);
}

function DataTableInner({
	id,
	data,
	isLoading,
}: { id: string; data: GetCounterpartiesResponse; isLoading: boolean }) {
	const router = useRouter();
	const ability = useAbility();

	const columns = useMemo<Column<CounterpartyEntity>[]>(
		() => [
			{
				field: 'title',
				headerName: 'Название',
				// width: 300,
				getQuickFilterText: ({ value }) => value,
				cellRenderer: ({ data }: { data: CounterpartyEntity }) => (
					<div className="flex items-center gap-2">
						<Icon
							data={
								data.type === CounterpartyType.LegalEntity
									? Layers
									: data.type === CounterpartyType.IndividualEntrepreneur
										? Briefcase
										: Person
							}
						/>
						{data.title}
						{data.categories.map((c) => (
							<CounterpartyCategoryLabel category={c} key={c} />
						))}
					</div>
				),
			},
			{
				field: 'inn',
				headerName: 'ИНН',
				// width: 130,
				getQuickFilterText: ({ value }) => value,
			},
			{
				field: 'email',
				headerName: 'Email',
				cellRenderer: EmailColumn,
				// width: 170,
			},
			{
				field: 'phone',
				headerName: 'Телефон',
				cellRenderer: PhoneColumn,
				// width: 170,
			},
			{
				field: 'website',
				headerName: 'Веб-сайт',
				cellRenderer: UrlColumn,
				// width: 170,
			},
			{
				field: 'legalAddress',
				headerName: 'Юридический адрес',
				// width: 500,
			},
			defaultArchivedColumn,
			...defaultMetaColumns,
		],
		[],
	);

	const actions = useCallback<Actions<CounterpartyEntity>>(
		(row) => [
			{
				text: 'Открыть',
				iconStart: <Icon data={Eye} size={15} />,
				action: () => router.push(routes.counterparty(row.id)),
			},
			{
				action: () =>
					NiceModal.show(DeleteCounterpartyDialog, {
						counterpartyId: row.id,
					}),
				iconStart: <Icon data={TrashBin} size={15} />,
				text: 'Удалить',
				theme: 'danger' as const,
				hidden: !ability.can('delete', 'Counterparty'),
			},
		],
		[ability.can, router.push],
	);

	return (
		<DataTable
			gridId={id}
			data={data}
			getRowId={(row) => row.data.id.toString()}
			loading={isLoading}
			actions={actions}
			columns={columns}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					router.push(routes.counterparty(event.data.id));
				}
			}}
		/>
	);
}
