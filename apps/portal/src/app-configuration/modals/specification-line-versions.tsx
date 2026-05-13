import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { Link } from '@/components/ui/link';
import { Table } from '@gravity-ui/uikit';
import { useGetProjectSpecificationLine } from '@manage-easy/sdk/hooks/projectSpecificationLines';

export const SpecificationLinesModal = NiceModal.create<{
	specificationLineId: number;
	projectId: number;
}>(({ specificationLineId, projectId }) => {
	const { data: specificationLine } = useGetProjectSpecificationLine(
		specificationLineId,
		projectId,
	);
	const modal = useModal();

	return (
		<BaseDialogWrapper title="История изменений" size="m">
			{specificationLine && (
				<Table
					data={
						[
							{
								value: `${specificationLine?.value} (Текущая версия)`,
								title: specificationLine.destination ? (
									<Link
										href={`projects/construction/${projectId}/documents/${specificationLine.destination.id}`}
									>
										{specificationLine.destination.title}
									</Link>
								) : (
									'ТЗ'
								),
								// createdAt: specificationLine?.createdAt,
							},
							...(specificationLine?.prevValues?.map((item) => item) ?? []),
							...(specificationLine.destination
								? [
										{
											value: specificationLine.originalValue,
											title: 'ТЗ',
										},
									]
								: []),
						] as {
							value: string;
							agreementId?: number;
							title: string;
						}[]
					}
					columns={[
						// {
						// 	id: 'createdAt',
						// 	name: 'Дата и время',
						// 	template: ({ createdAt }) =>
						// 		dateTime({ input: createdAt }).format('HH:mm DD:MM:YYYY'),
						// },
						{
							id: 'value',
							name: 'Значение',
							width: '75%',
							template: ({ value }) => value,
						},
						{
							id: 'title',
							name: 'Источник',
							template: ({ title, agreementId }) =>
								agreementId ? (
									<Link
										href={`projects/construction/${projectId}/documents/${agreementId}`}
									>
										{title}
									</Link>
								) : (
									title
								),
						},

						// {
						// 	width: '5%',
						// 	id: 'actions',
						// 	name: '',
						// 	template: (data, index) => (
						// 		<DropdownMenu
						// 			disabled={index === 0}
						// 			items={[
						// 				{
						// 					iconStart: (
						// 						<Icon
						// 							size={16}
						// 							data={ArrowRotateLeft}
						// 							className="mr-1.5"
						// 						/>
						// 					),
						// 					action: () =>
						// 						createFiles({
						// 							id: data.fileId,
						// 							data: {
						// 								objectId: data.object.id,
						// 								title: data.title,
						// 								description: data.description,
						// 							},
						// 						}),
						// 					text: 'Восстановить',
						// 				},
						// 			]}
						// 		/>
						// 	),
						// },
					]}
				/>
			)}
		</BaseDialogWrapper>
	);
});
