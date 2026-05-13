import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import NiceModal from '@ebay/nice-modal-react';
import { EditableDefinitionList } from '@manage-easy/editable-fields';

import { Text } from '@gravity-ui/uikit';
import {
	useGetProjectResource,
	useUpdateProjectResource,
} from '@manage-easy/sdk/hooks/projectsResources';
import { ProjectResourceEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { useCallback } from 'react';

type FormState = ProjectResourceEntity;

export const ProjectResourceDetailsModal = NiceModal.create<{
	resourceId: number;
}>(({ resourceId }) => {
	const { data } = useGetProjectResource(resourceId);
	const { mutateAsync: updateProjectResource, isPending } =
		useUpdateProjectResource();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateProjectResource({
				id: resourceId,
				data: values,
			});
		},
		[resourceId, updateProjectResource],
	);

	return (
		<BaseDialogWrapper title="Детали ресурса">
			<div className="flex flex-col gap-2 pb-[24px]">
				{data && (
					<EditableDefinitionList
						nameMaxWidth={150}
						entity={data}
						onSave={onSave}
						isLoading={isPending}
						items={[
							{
								name: 'Название',
								children: data.title,
							},
						]}
					/>
				)}

				<div className="mt-[var(--g-spacing-4)] mb-[var(--g-spacing-2)]">
					<Text variant="subheader-2" color="complementary">
						План
					</Text>
				</div>

				{data && (
					<EditableDefinitionList
						nameMaxWidth={150}
						entity={data}
						onSave={onSave}
						isLoading={isPending}
						items={[
							{
								name: 'Цена, ед.',
								children: `${formatPrice(data.planUnitPrice)} / ${data.unitMeasure?.alias}`,
							},
							{
								name: 'Объем',
								children: `${data.planVolume} ${data.unitMeasure?.alias}`,
							},
							{
								name: 'Сумма',
								children: `${formatPrice(data.planAmount)}`,
							},
						]}
					/>
				)}

				<div className="mt-[var(--g-spacing-4)] mb-[var(--g-spacing-2)]">
					<Text variant="subheader-2" color="complementary">
						Факт
					</Text>
				</div>

				{data && (
					<EditableDefinitionList
						nameMaxWidth={150}
						entity={data}
						onSave={onSave}
						isLoading={isPending}
						items={[
							{
								name: 'Цена, ед.',
								children: `${formatPrice(data.actualUnitPrice)} / ${data.unitMeasure?.alias}`,
							},
							{
								name: 'Объем',
								children: `${data.actualVolume} ${data.unitMeasure?.alias}`,
							},
							{
								name: 'Сумма',
								children: `${formatPrice(data.actualAmount)}`,
							},
						]}
					/>
				)}
			</div>
		</BaseDialogWrapper>
	);
});
