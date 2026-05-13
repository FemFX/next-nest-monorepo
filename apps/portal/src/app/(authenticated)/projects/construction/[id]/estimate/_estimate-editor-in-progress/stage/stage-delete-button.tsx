import { ConfirmDialog } from '@gravity-ui/components';
import { TrashBin } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { useDeleteProjectStage } from '@manage-easy/sdk/hooks/projectsStages';
import { useDisclosure } from '@mantine/hooks';

import Can from '@/lib/casl/components/can';

export function EstimateEditorStageDeleteButton({
	id,
	little,
	loading,
	className,
}: {
	id: number;
	little?: boolean;
	loading?: boolean;
	className?: string;
}) {
	const [isOpen, { open, close }] = useDisclosure();

	const { mutateAsync: deleteStage, isPending: isLoading } =
		useDeleteProjectStage();

	return (
		<Can I="delete" a="ProjectStage">
			<div className={className}>
				<Tooltip content="Удалить" openDelay={0}>
					<Button
						loading={isLoading || loading}
						size={little ? 's' : 'l'}
						type="button"
						view="flat-secondary"
						onClick={(e) => {
							e.stopPropagation();
							open();
						}}
					>
						<Icon data={TrashBin} size={little ? 14 : 16} />
					</Button>
				</Tooltip>
			</div>
			<ConfirmDialog
				open={isOpen}
				onClose={close}
				title="Удаление этапа"
				message="Вы уверены, что хотите удалить этап проекта?"
				onClickButtonApply={() => deleteStage({ id })}
				onClickButtonCancel={close}
				textButtonApply="Да"
				textButtonCancel="Нет"
			/>
		</Can>
	);
}
