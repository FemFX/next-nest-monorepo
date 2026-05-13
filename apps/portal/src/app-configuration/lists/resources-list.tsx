import { type FieldValues } from '@manage-easy/hook-forms';
import { useGetResources } from '@manage-easy/sdk/hooks/resources';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { ListProps, SelectableList } from './base';

const CreateResourceModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/create-resource').then(
			(e) => e.CreateResourceModal,
		),
	{ ssr: false },
);

export function ResourcesList<T extends FieldValues = FieldValues>(
	props: ListProps<T>,
) {
	const { data, isLoading } = useGetResources();

	return (
		<SelectableList
			{...props}
			data={data}
			isLoading={isLoading}
			getItemKey={(resource) => resource.id}
			getItemLabel={(resource) => resource.title}
			getItemKeywords={(resource) => [resource.title]}
			onActionClick={() => NiceModal.show(CreateResourceModal)}
		/>
	);
}
