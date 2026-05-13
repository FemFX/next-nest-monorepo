'use client';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import type { ButtonSize } from '@gravity-ui/uikit';
import type { ArchitecturalProjectEntity } from '@manage-easy/sdk/types';

const CreateArchitecturalProjectModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-architectural-project').then(
		(e) => e.CreateArchitecturalProjectModal,
	),
);

export function CreateArchitecturalProjectButton({
	shouldRedirect = false,
	isFlat = false,
	onSuccess,
	size,
}: {
	shouldRedirect?: boolean;
	isFlat?: boolean;
	onSuccess?: (data?: ArchitecturalProjectEntity) => void;
	size?: ButtonSize;
}) {
	return (
		<Can I="create" a="ArchitecturalProject">
			<CreateButton
				size={size ?? 'l'}
				view={isFlat ? 'flat-action' : 'action'}
				onClick={() =>
					NiceModal.show(CreateArchitecturalProjectModal, {
						shouldRedirect,
						onSuccess,
					})
				}
			>
				Новый проект
			</CreateButton>
		</Can>
	);
}
