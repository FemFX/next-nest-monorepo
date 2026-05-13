import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateProjectResourceDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-resource').then(
		(e) => e.CreateProjectResourceDialog,
	),
);

export function EstimateEditorResourceAdder({
	workId,
	projectId,
}: {
	workId: number;
	projectId: number;
}) {
	return (
		<Can I="create" a="ProjectResource">
			<div className="relative h-10 justify-between px-[26px] py-0">
				<div className="size-full box-border flex items-center pl-[25px]">
					<CreateButton
						size="s"
						onClick={() =>
							NiceModal.show(CreateProjectResourceDialog, {
								workId,
								projectId,
								inProgress: true,
							})
						}
					>
						Добавить ресурс
					</CreateButton>
				</div>
			</div>
		</Can>
	);
}
