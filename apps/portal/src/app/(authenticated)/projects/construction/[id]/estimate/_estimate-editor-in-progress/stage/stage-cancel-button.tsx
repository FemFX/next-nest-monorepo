import { ConfirmDialog } from '@gravity-ui/components';
import { Eye, EyeSlash } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { useUpdateProjectStage } from '@manage-easy/sdk/hooks/projectsStages';
import { useDisclosure } from '@mantine/hooks';

import Can from '@/lib/casl/components/can';

export function EstimateEditorStageCancelButton({
	id,
	little,
	loading,
	className,
	isCanceled,
}: {
	id: number;
	little?: boolean;
	loading?: boolean;
	className?: string;
	isCanceled: boolean;
}) {
	const [isOpen, { open, close }] = useDisclosure();

	const { mutateAsync: updateStage, isPending: isLoading } =
		useUpdateProjectStage();

	return (
		<Can I="update" a="ProjectStage">
			<div className={className}>
				<Tooltip content={!isCanceled ? 'Отменить' : 'Вернуть'} openDelay={0}>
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
						<Icon data={isCanceled ? Eye : EyeSlash} size={little ? 14 : 16} />
					</Button>
				</Tooltip>
			</div>
			<ConfirmDialog
				open={isOpen}
				onClose={close}
				title={`${!isCanceled ? 'Отмена' : 'Возврат'}  запланированного этапа`}
				message={`Вы уверены, что хотите ${!isCanceled ? 'отменить' : 'вернуть'} этап проекта?`}
				onClickButtonApply={() => {
					updateStage({ id, data: { isCanceled: !isCanceled } });
					close();
				}}
				onClickButtonCancel={close}
				textButtonApply="Да"
				textButtonCancel="Нет"
			/>
		</Can>
	);
}
