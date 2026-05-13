import type { ReactNode } from 'react';

import { Pencil } from '@gravity-ui/icons';
import {
	Button,
	Dialog,
	type DialogProps,
	Icon,
	Tooltip,
	useMobile,
} from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { useDisclosure } from '@mantine/hooks';

export type DefinitionListEditableFieldProps = {
	title: string;
	field?: ReactNode;
	dialogProps?: EditableDialogProps;
	isLoading: boolean;
	onSubmit: () => Promise<void>;
	onClose?: () => void;
	onReset?: () => void;
	children: ReactNode;
};

export function DefinitionListEditableField({
	title,
	field,
	onSubmit,
	dialogProps,
	onClose,
	onReset,
	children,
	isLoading,
}: DefinitionListEditableFieldProps) {
	const [isOpen, { open, close }] = useDisclosure();

	function onCloseDialog() {
		close();
		onReset?.();
		if (onClose) {
			setTimeout(() => {
				onClose();
			}, 500);
		}
	}

	return (
		<div className="flex items-center gap-[12px]">
			{field || EmptyColumnSymbol}
			<Tooltip content="Редактировать" openDelay={0}>
				<Button size="xs" view="flat-secondary" onClick={open}>
					<Icon data={Pencil} size={14} />
				</Button>
			</Tooltip>
			<EditableDialog
				title={title}
				{...dialogProps}
				isLoading={isLoading}
				isOpen={isOpen}
				onClose={onCloseDialog}
				onSubmit={async () => {
					await onSubmit().then(() => {
						onCloseDialog();
					});
				}}
			>
				{children}
			</EditableDialog>
		</div>
	);
}

type EditableDialogProps = Omit<
	DialogProps,
	'disableOutsideClick' | 'onClose' | 'onOutsideClick' | 'open' | 'children'
>;

export function EditableDialog({
	size,
	title,
	children,
	onSubmit,
	isOpen,
	onClose,
	isLoading,
	...dialogProps
}: {
	title: string;
	children: ReactNode;
	isOpen: boolean;
	onClose: () => void;
	onSubmit: () => Promise<void>;
	isLoading: boolean;
} & EditableDialogProps) {
	const isMobile = useMobile();

	return (
		<Dialog
			{...dialogProps}
			disableOutsideClick={isMobile}
			open={isOpen}
			size={isMobile ? 's' : size}
			onClose={onClose}
			onOutsideClick={onClose}
		>
			<form
				onSubmit={async (e) => {
					e.preventDefault();
					await onSubmit().then(() => {
						onClose();
					});
				}}
			>
				<Dialog.Header caption={title} />
				<Dialog.Body className="flex flex-col gap-[16px]">
					{children}
				</Dialog.Body>
				<div className="g-dialog-footer pb-[16px]! pt-[6px]!">
					<div className="g-dialog-footer__children" />
					<div className="g-dialog-footer__bts-wrapper">
						<div className="g-dialog-footer__button g-dialog-footer__button_action_cancel">
							<Button
								loading={isLoading}
								pin="round-round"
								size="l"
								type="button"
								view="flat"
								width="max"
								onClick={onClose}
							>
								Отмена
							</Button>
						</div>
						<div className="g-dialog-footer__button g-dialog-footer__button_action_apply">
							<Button
								className="g-dialog-footer__button-apply g-dialog-footer__button-apply_preset_default"
								loading={isLoading}
								pin="round-round"
								size="l"
								type="submit"
								view="action"
								width="max"
							>
								Сохранить
							</Button>
						</div>
					</div>
				</div>
			</form>
		</Dialog>
	);
}
