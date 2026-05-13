'use client';

import { DataTable, EmptyColumnSymbol } from '@manage-easy/data-table';
import { declineWord } from '@manage-easy/decline-word';
import { useGetProjectAgreements } from '@manage-easy/sdk/hooks/projectAgreements';
import type { ProjectAgreementEntity } from '@manage-easy/sdk/types';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { useRouter } from 'next/navigation';

import { defaultMetaColumns } from '@/app-configuration/data-tables/base/default-meta-columns';
import { routes } from '@/lib/routes';
import { Eye } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';

export function ProjectAgreementsDataTable({
	projectId,
}: {
	projectId: number;
}) {
	const { data, isLoading } = useGetProjectAgreements(projectId);

	const router = useRouter();

	return (
		<DataTable
			gridId="project-agreements"
			data={data ?? []}
			loading={isLoading}
			getRowId={(row) => row.data.id.toString()}
			columns={[
				{
					colId: 'title',
					headerName: 'Название',
					// width: 300,
					cellRenderer: ({
						data,
					}: {
						data: ProjectAgreementEntity;
					}) =>
						`${data.title}. ДС №${data.number}${data.signedDate ? ` от ${formatDateDefault(data.signedDate)}` : ''}`,
				},
				{
					field: 'amountChange',
					headerName: 'Изменение суммы',
					// width: 200,
					cellRenderer: ({
						data,
					}: {
						data: ProjectAgreementEntity;
					}) => {
						if (data.amountChange === 0) {
							return EmptyColumnSymbol;
						}
						const payedPayments = data.planPayments.filter(
							(e) => e.isPaid,
						).length;
						const notPayedPayments = data.planPayments.filter(
							(e) => !e.isPaid,
						).length;
						const totalPayments = data.planPayments.length;

						const result = `${data.amountChange > 0 ? '+' : ''}${formatPrice(data.amountChange)}`;

						if (notPayedPayments === 0) {
							return `${result} (оплачено)`;
						}
						if (notPayedPayments === 1 && totalPayments === 1) {
							return `${result} (не оплачено)`;
						}

						return `${result} (${payedPayments}/${totalPayments} оплачено)`;
					},
				},
				{
					field: 'durationChange',
					headerName: 'Изменение срока',
					// width: 200,
					cellRenderer: ({ value }: { value: number }) =>
						value === 0
							? EmptyColumnSymbol
							: `${value > 0 ? '+' : ''}${value} ${declineWord(value, {
									base: 'д',
									one: 'ень',
									two: 'ня',
									five: 'ней',
								})}`,
				},
				{
					field: 'termsChanged',
					headerName: 'Изменение ТЗ',
					// width: 200,
					cellRenderer: ({ value }: { value: boolean }) =>
						value ? 'Да' : 'Нет',
				},
				{
					field: 'newTermsAdded',
					headerName: 'Расширение ТЗ',
					// width: 200,
					cellRenderer: ({ value }: { value: boolean }) =>
						value ? 'Да' : 'Нет',
				},
				...defaultMetaColumns,
			]}
			actions={(row) => [
				{
					text: 'Открыть',
					iconStart: <Icon data={Eye} size={15} />,
					action: () =>
						router.push(routes.constructionProjectAgreement(projectId, row.id)),
				},
			]}
			onRowDoubleClicked={(event) => {
				if (event.data) {
					router.push(
						routes.constructionProjectAgreement(projectId, event.data.id),
					);
				}
			}}
		/>
	);
}
