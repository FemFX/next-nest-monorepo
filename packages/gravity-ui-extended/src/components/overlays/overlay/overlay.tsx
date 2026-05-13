import { cn } from '@manage-easy/cn';
import { ReactNode } from 'react';
import './overlay.scss';

export type OverlayBackground = 'base' | 'float';

export interface OverlayProps {
	className?: string;
	background?: OverlayBackground;
	visible?: boolean;
	children?: ReactNode;
}

export function Overlay({
	className,
	background = 'base',
	visible = false,
	children,
}: OverlayProps) {
	return (
		<div
			className={cn('g-overlay', { 'g-overlay_visible': visible }, className)}
		>
			<div
				className={cn('g-overlay__background', {
					[`g-overlay__background_style_${background}`]: background,
				})}
			/>
			{children && <div className="g-overlay__children">{children}</div>}
		</div>
	);
}
