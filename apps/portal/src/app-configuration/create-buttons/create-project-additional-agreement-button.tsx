'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import type { ButtonButtonProps } from '@gravity-ui/uikit';
import { ReactNode } from 'react';

const CreateProjectAgreementModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-additional-agreement').then(
		(e) => e.CreateProjectAgreementModal,
	),
);

export function CreateProjectAgreementButton({
	projectId,
	children,
	...props
}: {
	projectId: number;
	children?: ReactNode;
} & ButtonButtonProps) {
	return (
		<Can I="create" a="ProjectAgreement">
			<CreateButton
				onClick={() =>
					NiceModal.show(CreateProjectAgreementModal, { projectId })
				}
				{...props}
			>
				{children || 'Новое соглашение'}
			</CreateButton>
		</Can>
	);
}
