import { Label } from '@gravity-ui/uikit';

export function Tag({ tag }: { tag: string }) {
	return (
		<Label theme="info" className="absolute! bottom-1 right-1">
			{tag}
		</Label>
	);
}
