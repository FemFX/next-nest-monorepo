import type { Dispatch, SetStateAction } from 'react';

import { ConfirmDialog } from '@gravity-ui/components';
import { Eye, EyeSlash } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { useDisclosure } from '@mantine/hooks';

import Can from '@/lib/casl/components/can';

export function EstimateEditorResourceCancelButton({
	loading,
	onClick,
	onOpenChange,
	className,
	isCanceled,
}: {
	loading: boolean;
	onClick: () => void;
	onOpenChange?: Dispatch<SetStateAction<boolean>>;
	className?: string;
	isCanceled: boolean;
}) {
	const [isOpen, { open, close }] = useDisclosure();

	return (
		<Can I="update" a="ProjectResource">
			<div className={className}>
				<Tooltip content={!isCanceled ? 'Отменить' : 'Вернуть'} openDelay={0}>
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
						<Icon data={isCanceled ? Eye : EyeSlash} size={14} />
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
				title={`${!isCanceled ? 'Отмена' : 'Возврат'}  запланированного ресурса`}
				message={`Вы уверены, что хотите ${!isCanceled ? 'отменить' : 'вернуть'} ресурс проекта?`}
				onClickButtonApply={() => {
					onClick();
					close();
				}}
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
