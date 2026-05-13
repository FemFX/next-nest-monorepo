import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Xmark } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';

const DeleteArchitecturalProjectLabelDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-architectural-project-label').then(
		(e) => e.DeleteArchitecturalProjectLabelDialog,
	),
);
const DeleteConstructionProjectLabelDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-construction-project-label').then(
		(e) => e.DeleteConstructionProjectLabelDialog,
	),
);

export function ProjectLabel({
	color,
	title,
	labelId,
	projectId,
	architecturalProjectId,
}: {
	color: string;
	title: string;
	labelId?: number;
	projectId?: number;
	architecturalProjectId?: number;
}) {
	return (
		<>
			<div
				className="g-flat-label g-label g-label_theme_normal g-label_size_s rounded-[16px]"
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
						{projectId && labelId && (
							<button
								onClick={() => {
									if (architecturalProjectId) {
										NiceModal.show(DeleteArchitecturalProjectLabelDialog, {
											labelId,
											projectId: architecturalProjectId,
										});
									}
									if (projectId) {
										NiceModal.show(DeleteConstructionProjectLabelDialog, {
											labelId,
											projectId,
										});
									}
								}}
								className="cursor-pointer!"
								type="button"
							>
								<Icon data={Xmark} />
							</button>
						)}
					</div>
				</div>
			</div>
		</>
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
