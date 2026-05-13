import type { PropsWithChildren } from 'react';

import { Dialog, type DialogProps } from '@gravity-ui/uikit';

import { EditableFieldDialogFooter } from './footer';
import { EditableFieldDialogApplyButton } from './footer/apply-button';
import { EditableFieldDialogCancelButton } from './footer/cancel-button';
import { EditableFieldDialogForm } from './form';
import { EditableFieldDialogWrapper } from './wrapper';

export type EditableFieldDialogProps = PropsWithChildren<
	{
		title: string;
		cancelButtonText?: string;
		applyButtonText?: string;
		paths: string[];
	} & Omit<
		DialogProps,
		'disableOutsideClick' | 'onClose' | 'onOutsideClick' | 'open' | 'children'
	>
>;

export function EditableFieldDialog({
	children,
	title,
	applyButtonText,
	cancelButtonText,
	paths,
	...props
}: EditableFieldDialogProps) {
	return (
		<EditableFieldDialogWrapper {...props}>
			<EditableFieldDialogForm paths={paths}>
				<Dialog.Header caption={title} />
				<Dialog.Body className="flex flex-col gap-[16px]">
					{children}
				</Dialog.Body>
				<EditableFieldDialogFooter>
					<EditableFieldDialogCancelButton text={cancelButtonText} />
					<EditableFieldDialogApplyButton text={applyButtonText} />
				</EditableFieldDialogFooter>
			</EditableFieldDialogForm>
		</EditableFieldDialogWrapper>
	);
}
