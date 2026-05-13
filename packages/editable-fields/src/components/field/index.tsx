import { type PropsWithChildren, type ReactNode } from 'react';

import { EditableFieldDialog, type EditableFieldDialogProps } from '../dialog';
import { EditableFieldProvider } from '../providers/editable-field';
import { EditableFieldEditButton } from './edit-button';

type EditableFieldProps = PropsWithChildren<{
	title: string;
	field?: ReactNode | string | boolean;
	dialogProps?: Omit<EditableFieldDialogProps, 'title'>;
	paths: string[];
}>;

export function EditableField({
	title,
	field,
	dialogProps,
	children,
	paths,
}: EditableFieldProps) {
	return (
		<EditableFieldProvider>
			<div className="flex items-center gap-[12px]">
				{renderField(field)}
				<EditableFieldEditButton />
				<EditableFieldDialog paths={paths} title={title} {...dialogProps}>
					{children}
				</EditableFieldDialog>
			</div>
		</EditableFieldProvider>
	);
}

function renderField(field?: ReactNode | string | boolean) {
	if (typeof field === 'boolean') {
		return field ? 'Да' : 'Нет';
	}
	if (typeof field === 'string') {
		if (field.trim() === '') {
			return '—';
		}
		return <span className="whitespace-pre">{field}</span>;
	}
	if (typeof field === 'undefined') {
		return '—';
	}
	return field;
}
