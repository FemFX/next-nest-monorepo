import { useContext } from 'react';

import { EditableFieldContext } from '../components/providers/editable-field';

export function useEditableField() {
	const context = useContext(EditableFieldContext);
	if (!context) {
		throw new Error(
			'useEditable must be used within an <EditableFieldProvider>',
		);
	}

	return context;
}
