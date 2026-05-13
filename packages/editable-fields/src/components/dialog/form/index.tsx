import type { PropsWithChildren } from 'react';

import { useEditable } from '../../../hooks/use-editable';
import { useEditableField } from '../../../hooks/use-editable-field';

export function EditableFieldDialogForm({
	children,
	paths,
}: PropsWithChildren<{ paths: string[] }>) {
	const { onReset, onSave } = useEditable();
	const { close } = useEditableField();

	return (
		<form
			onReset={onReset}
			onSubmit={async (e) => {
				e.preventDefault();
				await onSave(paths).then(() => {
					close();
				});
			}}
		>
			{children}
		</form>
	);
}
