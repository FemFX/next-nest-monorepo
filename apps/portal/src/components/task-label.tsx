import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Xmark } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { Show } from '@manage-easy/gravity-ui-extended';

const DeleteLabelOnTaskDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-label-on-task').then(
		(e) => e.DeleteLabelOnTaskDialog,
	),
);

export function TaskLabel({
	color,
	title,
	labelId,
	taskId,
}: { color: string; title: string; labelId?: number; taskId?: number }) {
	return (
		<div
			className="g-flat-label g-label g-label_theme_normal g-label_size_xs rounded-[16px]"
			style={{
				// @ts-ignore
				'--_--bg-color': hexToRGB(color),
				border: `1px solid ${color}`,
				// @ts-ignore
				'--_--text-color': color,
			}}
		>
			<div className="g-label__text">
				<div className="g-label__content flex items-center gap-1">
					{title}
					<Show when={labelId && taskId}>
						<button
							onClick={() =>
								NiceModal.show(DeleteLabelOnTaskDialog, {
									labelId,
									taskId,
								})
							}
							className="cursor-pointer!"
							type="button"
						>
							<Icon data={Xmark} />
						</button>
					</Show>
				</div>
			</div>
		</div>
	);
}

function hexToRGB(input: string) {
	const hex = input.replace(/^#/, '');

	let r = 0;
	let g = 0;
	let b = 0;
	if (hex.length === 3) {
		r = Number.parseInt(hex[0] + hex[0], 16);
		g = Number.parseInt(hex[1] + hex[1], 16);
		b = Number.parseInt(hex[2] + hex[2], 16);
	} else if (hex.length === 6) {
		r = Number.parseInt(hex.substring(0, 2), 16);
		g = Number.parseInt(hex.substring(2, 4), 16);
		b = Number.parseInt(hex.substring(4, 6), 16);
	} else {
		throw new Error('Invalid HEX color');
	}

	return `rgb(${r} ${g} ${b} / var(--bg-opacity, 1))`;
}
