import { useContext } from 'react';

import {
	EditableContext,
	type EditableContextType,
} from '../components/providers/editable';

export function useEditable<T>() {
	const context = useContext(EditableContext);
	if (!context) {
		throw new Error('useEditable must be used within an <EditableProvider>');
	}

	return context as EditableContextType<T>;
}
