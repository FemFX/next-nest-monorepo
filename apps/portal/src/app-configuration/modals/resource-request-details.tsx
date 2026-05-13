import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import NiceModal from '@ebay/nice-modal-react';
import { DefinitionList } from '@gravity-ui/uikit';

import { ProjectResourceEntity } from '@manage-easy/sdk/types';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { OrderLabel } from '../data-tables/project-resource-requests';
import { ResourceTypeLabel } from '../labels/resource-type';
import { SplitButton } from './split-resource-request';

export const RequestModal = NiceModal.create<{
	data: ProjectResourceEntity;
	resources: ProjectResourceEntity[];
	projectId?: number;
}>(({ data, resources, projectId }) => {
	return (
		<BaseDialogWrapper title="Детали потребности">
			<div className="flex flex-col gap-5">
				<div className="flex items-center gap-3">
					<ResourceTypeLabel size="xs" value={data.type} />
					{data?.orderIds &&
						data.orderIds.length > 0 &&
						data.orderIds.map((orderId) => (
							<OrderLabel
								key={orderId}
								orderId={orderId}
								// TODO
								orderTitle={`Заказ №${orderId}`}
								projectId={projectId}
							/>
						))}
					{/*{data?.batchNumber && (*/}
					{/*	<BatchLabel*/}
					{/*		resources={(resources ?? []).filter(*/}
					{/*			(item) => item.resourceId === data.resourceId,*/}
					{/*		)}*/}
					{/*		batchNumber={data.batchNumber}*/}
					{/*	/>*/}
					{/*)}*/}
				</div>
				<DefinitionList>
					<DefinitionList.Item name="Название">
						<Link href={routes.resource(data.id)}>{data.title}&nbsp;</Link>
					</DefinitionList.Item>
					{/* <DefinitionList.Item name="Дата создания">
						{data?.createdAt ? formatDateDefault(data.createdAt) : '-'}
					</DefinitionList.Item> */}
					<DefinitionList.Item name="Потребуется к">
						{data?.neededAt ? formatDateDefault(data.neededAt) : '-'}
					</DefinitionList.Item>
					<DefinitionList.Item name="Заказано/Всего">
						<div className="flex items-center gap-2">
							<span>
								{data.orderedVolume.toFixed(2)} / {data.actualVolume.toFixed(2)}
							</span>
							<SplitButton maxQuantity={+data.actualVolume} id={data.id} />
						</div>
					</DefinitionList.Item>
					<DefinitionList.Item name="Цена, ед.">
						{formatPrice(data.actualUnitPrice)} / {data.unitMeasure?.alias}
					</DefinitionList.Item>
					<DefinitionList.Item name="Сумма">
						{formatPrice(data.actualVolume * data.actualUnitPrice)}
					</DefinitionList.Item>
					{/*<DefinitionList.Item name="По плану">*/}
					{/*	<ResourcePlannedLabel value={data.isPlanned} />*/}
					{/*</DefinitionList.Item>*/}
				</DefinitionList>
			</div>
			{/* <div className="mt-3 flex flex-col gap-1.5">
				<Text variant="subheader-2">Поставщики</Text>
				<SuppliersTable suppliers={data.suppliers} />
			</div> */}
		</BaseDialogWrapper>
	);
});
// function SuppliersTable({ suppliers }: { suppliers: SupplierEntity[] }) {
// 	return (
// 		<Table
// 			data={suppliers}
// 			columns={[
// 				{ id: 'title', name: 'Название', template: ({ title }) => title },
// 				{
// 					id: 'unitPrice',
// 					name: 'Цена, ед.',
// 					template: ({ unitPrice }) => `${formatPrice(unitPrice)}`,
// 				},
// 			]}
// 		/>
// 	);
// }
