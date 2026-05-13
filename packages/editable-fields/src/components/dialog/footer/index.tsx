import type { PropsWithChildren } from 'react';

export function EditableFieldDialogFooter({ children }: PropsWithChildren) {
	return (
		<div className="g-dialog-footer pb-[16px]! pt-[6px]!">
			<div className="g-dialog-footer__children" />
			<div className="g-dialog-footer__bts-wrapper">{children}</div>
		</div>
	);
}
