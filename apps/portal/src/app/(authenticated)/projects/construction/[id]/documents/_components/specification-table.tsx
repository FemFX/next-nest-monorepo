'use client';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Pencil, TrashBin } from '@gravity-ui/icons';
import { DropdownMenu, Icon, Table } from '@gravity-ui/uikit';

import { useGetProjectAgreementOnSpecificationLines } from '@manage-easy/sdk/hooks/projectAgreementsOnSpecificationLines';
import { ProjectAgreementOnSpecificationLineAction } from '@manage-easy/sdk/types';
import { formatDateDefault } from '@manage-easy/utils';

const DeleteAgreementOnSpecificationLineDialog = dynamicComponent(() =>
	import(
		'@/app-configuration/modals/delete-agreement-on-specification-line'
	).then((e) => e.DeleteAgreementOnSpecificationLineDialog),
);

const UpdateAgreementOnSpecificationLineModal = dynamicComponent(() =>
	import(
		'@/app-configuration/modals/update-agreement-on-specification-line'
	).then((e) => e.UpdateAgreementOnSpecificationLineModal),
);

export function SpecificationsTable({
	agreementId,
}: {
	agreementId: number;
}) {
	return <SpecificationsTableInner agreementId={agreementId} />;
}

export function SpecificationsTableInner({
	agreementId,
}: {
	agreementId: number;
}) {
	const { data } = useGetProjectAgreementOnSpecificationLines(agreementId);

	return (
		<Table
			data={data ?? []}
			columns={[
				{
					id: 'action',
					name: 'Действие',
					width: '10%',
					template: ({ action, value }) => {
						if (action === ProjectAgreementOnSpecificationLineAction.Added) {
							return (
								<span className="font-semibold text-green-600">Добавлено</span>
							);
						}
						if (value.trim() === '') {
							return (
								<span className="font-semibold text-red-600">Удалено</span>
							);
						}
						return (
							<span className="font-semibold text-blue-600">Изменено</span>
						);
					},
				},
				{
					width: '36%',
					id: 'previousValue',
					name: 'Предыдущее значение',
					template: ({ value }) => value,
				},
				{
					width: '36%',
					id: 'value',
					name: 'Новое значение',
					template: ({ value }) => value,
				},
				{
					id: 'createdAt',
					name: 'Дата создания',
					width: '12%',
					template: ({ createdAt }) => formatDateDefault(createdAt),
				},
				{
					width: '6%',
					id: 'actions',
					name: '',
					template: (data) => (
						<DropdownMenu
							popupProps={{
								placement: 'left-end',
							}}
							items={[
								{
									action: () =>
										NiceModal.show(UpdateAgreementOnSpecificationLineModal, {
											agreementId,
											lineId: data.lineId,
											initial: data.value,
										}),
									text: 'Редактировать',
									iconStart: (
										<Icon data={Pencil} size={16} className="mr-1.5" />
									),
								},
								{
									action: () =>
										NiceModal.show(DeleteAgreementOnSpecificationLineDialog, {
											lineId: data.lineId,
											agreementId,
										}),
									text: 'Удалить',
									theme: 'danger' as const,
									iconStart: (
										<Icon data={TrashBin} size={16} className="mr-1.5" />
									),
								},
							]}
						/>
					),
				},
			]}
		/>
	);
}
