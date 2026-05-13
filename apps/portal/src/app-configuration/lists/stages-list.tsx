import { type FieldValues } from '@manage-easy/hook-forms';
import { useGetStages } from '@manage-easy/sdk/hooks/stages';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { useHotkeys } from '@mantine/hooks';
import { ListProps, SelectableList } from './base';

const CreateStageModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/create-stage').then(
			(e) => e.CreateStageModal,
		),
	{ ssr: false },
);

export function StagesList<T extends FieldValues = FieldValues>(
	props: ListProps<T>,
) {
	const { data, isLoading } = useGetStages();

	useHotkeys([
		['ctrl+K', () => NiceModal.show(CreateStageModal)],
		['mod+K', () => NiceModal.show(CreateStageModal)],
	]);

	return (
		<SelectableList
			{...props}
			data={data}
			isLoading={isLoading}
			getItemKey={(stage) => stage.id}
			getItemLabel={(stage) => stage.title}
			getItemKeywords={(stage) => [stage.title]}
			onActionClick={() => NiceModal.show(CreateStageModal)}
		/>
	);
}
