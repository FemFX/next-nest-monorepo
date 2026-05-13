import { Select, type SelectProps } from '@gravity-ui/uikit';

export function SingleSelect({
	value,
	onUpdate,
	...props
}: Omit<SelectProps, 'value' | 'onUpdate'> & {
	value?: string;
	onUpdate: (value: string) => void;
}) {
	return (
		<Select
			{...props}
			value={value ? [value] : []}
			onUpdate={(e) => onUpdate(e[0])}
		/>
	);
}
