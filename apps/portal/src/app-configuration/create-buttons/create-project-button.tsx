'use client';

import NiceModal from '@ebay/nice-modal-react';
import type { ButtonSize } from '@gravity-ui/uikit';
import type { ProjectEntity } from '@manage-easy/sdk/types';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateProjectModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project').then(
		(e) => e.CreateProjectModal,
	),
);

export function CreateProjectButton({
	shouldRedirect = false,
	isFlat,
	onSuccess,
	size,
}: {
	shouldRedirect?: boolean;
	isFlat?: boolean;
	onSuccess?: (data?: ProjectEntity) => void;
	size?: ButtonSize;
}) {
	return (
		<Can I="create" a="Project">
			<CreateButton
				view={isFlat ? 'flat-action' : 'action'}
				onClick={() =>
					NiceModal.show(CreateProjectModal, { shouldRedirect, onSuccess })
				}
				size={size}
			>
				Новый проект
			</CreateButton>
		</Can>
	);
}
