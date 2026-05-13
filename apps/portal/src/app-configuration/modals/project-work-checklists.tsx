import NiceModal from '@ebay/nice-modal-react';

import { WorkChecklists } from '@/app/(authenticated)/projects/construction/[id]/work-schedule/_components/checklists';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const ProjectWorkChecklistModal = NiceModal.create<{
	workId: number;
	projectId: number;
}>(({ workId, projectId }) => {
	return (
		<BaseDialogWrapper size="s" title="Чек-лист работы">
			<WorkChecklists workId={workId} projectId={projectId} />
		</BaseDialogWrapper>
	);
});
