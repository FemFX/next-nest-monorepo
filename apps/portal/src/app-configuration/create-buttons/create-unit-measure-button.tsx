'use client';

import NiceModal from '@ebay/nice-modal-react';
import type { ButtonSize } from '@gravity-ui/uikit';
import type { UnitMeasureEntity } from '@manage-easy/sdk/types';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateUnitMeasureModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-unit-measure').then(
		(e) => e.CreateUnitMeasureModal,
	),
);

export function CreateUnitMeasureButton({
	isFlat,
	onSuccess,
	size,
}: {
	isFlat?: boolean;
	onSuccess?: (data?: UnitMeasureEntity) => void;
	size?: ButtonSize;
}) {
	return (
		<Can I="create" a="UnitMeasure">
			<CreateButton
				size={size}
				view={isFlat ? 'flat-action' : 'action'}
				onClick={() => NiceModal.show(CreateUnitMeasureModal, { onSuccess })}
			>
				Новая единица измерения
			</CreateButton>
		</Can>
	);
}
