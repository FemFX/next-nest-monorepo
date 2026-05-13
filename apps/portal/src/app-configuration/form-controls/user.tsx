import { Select, type SelectProps } from '@gravity-ui/uikit';
import { useGetUsersOptions } from '@manage-easy/sdk/hooks/users';

export function UserSelect({
	excludeMe,
	excludeIDs,
	...props
}: Omit<SelectProps, 'options' | 'value' | 'onUpdate' | 'multiple'> & {
	excludeMe?: boolean;
	excludeIDs?: number[];
	value: number | null;
	onUpdate: (value: number | null) => void;
}) {
	const { data, isLoading } = useGetUsersOptions({
		excludeMe,
		excludeIDs,
	});

	return (
		<Select
			{...props}
			loading={isLoading}
			filterable
			options={data ?? []}
			size="l"
			width="max"
			value={
				props.value === null || !props.value ? [] : [props.value.toString()]
			}
			onUpdate={(values) => {
				props.onUpdate(values[0] ? Number(values[0]) : null);
			}}
		/>
	);
}

export function UsersSelect({
	excludeMe,
	excludeIDs,
	...props
}: Omit<SelectProps, 'options' | 'onUpdate' | 'value' | 'multiple'> & {
	excludeMe?: boolean;
	excludeIDs?: number[];
	value: number[];
	onUpdate: (value: number[]) => void;
}) {
	const { data, isLoading } = useGetUsersOptions({
		excludeMe,
		excludeIDs,
	});

	return (
		<Select
			{...props}
			loading={isLoading}
			filterable
			options={data ?? []}
			size="l"
			width="max"
			multiple
			value={props.value.map((e) => e.toString())}
			onUpdate={(values) => {
				props.onUpdate(values.map(Number));
			}}
		/>
	);
}
