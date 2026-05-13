import type { ReactNode } from 'react';

import type { DefinitionListItemProps } from '@gravity-ui/uikit';

import { EditableField } from '../components/field';

export function createEditableListField({
	title,
	field,
	form,
	paths,
}: {
	title: string;
	field?: ReactNode | string | boolean;
	form: ReactNode;
	paths: string[];
}): DefinitionListItemProps {
	return {
		name: title,
		children: (
			<EditableField paths={paths} title={title} field={field}>
				{form}
			</EditableField>
		),
	};
}
