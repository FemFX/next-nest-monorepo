import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { ProjectWorkEntity } from '@manage-easy/sdk/types';
import { CreateProjectWorkActForm } from '../forms/create-project-work-act-form-v2';

export const CreateProjectWorkActModal = NiceModal.create(
	({
		projectId,
		works,
		initialWorks,
	}: {
		projectId: number;
		works: ProjectWorkEntity[];
		initialWorks?: ProjectWorkEntity[];
	}) => {
		const modal = useModal();

		return (
			<BaseDialogWrapper title="Назначение исполнителей на работы">
				<CreateProjectWorkActForm
					works={works}
					initialWorks={initialWorks}
					projectId={projectId}
					onSuccess={modal.hide}
				/>
			</BaseDialogWrapper>
		);
	},
);
// export const CreateProjectWorkActModal = NiceModal.create(
// 	({ projectId,items }: { projectId: number;items:number[] }) => {
// 		const modal = useModal();

// 		return (
// 			<BaseDialogWrapper title="Новый акт">
// 				<CreateProjectWorkActForm
// 				items={items}
// 					projectId={projectId}
// 					onSuccess={modal.hide}
// 				/>
// 			</BaseDialogWrapper>
// 		);
// 	},
// );
