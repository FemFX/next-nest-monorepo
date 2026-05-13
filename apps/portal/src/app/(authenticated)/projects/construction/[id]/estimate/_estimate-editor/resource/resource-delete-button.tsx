import type { Dispatch, SetStateAction } from 'react';

import { ConfirmDialog } from '@gravity-ui/components';
import { TrashBin } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { useDisclosure } from '@mantine/hooks';

import Can from '@/lib/casl/components/can';

export function EstimateEditorResourceDeleteButton({
	loading,
	onClick,
	onOpenChange,
	className,
}: {
	loading: boolean;
	onClick: () => void;
	onOpenChange?: Dispatch<SetStateAction<boolean>>;
	className?: string;
}) {
	const [isOpen, { open, close }] = useDisclosure();

	return (
		<Can I="delete" a="ProjectResource">
			<div className={className}>
				<Tooltip content="Удалить" openDelay={0}>
					<Button
						loading={loading}
						size="s"
						type="button"
						view="flat-secondary"
						onClick={(e) => {
							e.stopPropagation();
							if (onOpenChange) {
								onOpenChange(true);
							}
							open();
						}}
					>
						<Icon data={TrashBin} size={14} />
					</Button>
				</Tooltip>
			</div>
			<ConfirmDialog
				open={isOpen}
				onClose={() => {
					close();
					if (onOpenChange) {
						onOpenChange(false);
					}
				}}
				title="Удаление ресурса"
				message="Вы уверены, что хотите удалить ресурс проекта?"
				onClickButtonApply={onClick}
				onClickButtonCancel={() => {
					close();
					if (onOpenChange) {
						onOpenChange(false);
					}
				}}
				textButtonApply="Да"
				textButtonCancel="Нет"
			/>
		</Can>
	);
}
