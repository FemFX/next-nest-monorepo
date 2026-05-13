'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';
import { useGetProjectWorks } from '@manage-easy/sdk/hooks/projectsWorks';

const CreateProjectWorkActModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-work-act').then(
		(e) => e.CreateProjectWorkActModal,
	),
);

export function CreateProjectWorkActButton({
	projectId,
}: {
	projectId: number;
}) {
	const { data: works } = useGetProjectWorks({
		projectId,
	});

	return (
		<CreateButton
			onClick={() =>
				NiceModal.show(CreateProjectWorkActModal, {
					projectId,
					works: works ?? [],
					initialWorks: [],
				})
			}
		>
			Назначить исполнителя
		</CreateButton>
	);
}
