import NiceModal from '@ebay/nice-modal-react';

import { StageChecklists } from '@/app/(authenticated)/projects/construction/[id]/work-schedule/_components/stage-checklists';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const ProjectStageChecklistModal = NiceModal.create<{
	stageId: number;
	projectId: number;
}>(({ stageId, projectId }) => {
	return (
		<BaseDialogWrapper size="s" title="Чек-лист этапа">
			<StageChecklists stageId={stageId} projectId={projectId} />
		</BaseDialogWrapper>
	);
});
