import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Plus } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { memo } from 'react';

const CreateProjectStageDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-stage').then(
		(e) => e.CreateProjectStageDialog,
	),
);

export const EstimateEditorStageAdder = memo(
	({ projectId }: { projectId: number }) => {
		return (
			<Can I="create" a="ProjectStage">
				<CreateButton
					size="l"
					view="outlined-action"
					onClick={() =>
						NiceModal.show(CreateProjectStageDialog, {
							projectId,
							inProgress: true,
						})
					}
				>
					<Icon data={Plus} />
					Добавить этап
				</CreateButton>
			</Can>
		);
	},
);
