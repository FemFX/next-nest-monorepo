import type { ReactNode } from 'react';

import { TrashBin } from '@gravity-ui/icons';
import { Button, Card, Disclosure, Icon } from '@gravity-ui/uikit';
import {
	type Control,
	type FieldArray,
	type FieldArrayPath,
	type FieldValues,
	type UseFieldArrayProps,
	useFieldArray,
	useFormContext,
} from 'react-hook-form';

import './styles.scss';

export function ArrayFormInput<
	TFieldValues extends FieldValues = FieldValues,
	TFieldArrayName extends
		FieldArrayPath<TFieldValues> = FieldArrayPath<TFieldValues>,
	TKeyName extends string = 'id',
>({
	control,
	name,
	label,
	appendValue,
	children,
	addCaption,
}: {
	control: Control<TFieldValues>;
	name: UseFieldArrayProps<TFieldValues, TFieldArrayName, TKeyName>['name'];
	label: string;
	appendValue:
		| FieldArray<TFieldValues, TFieldArrayName>
		| FieldArray<TFieldValues, TFieldArrayName>[];
	children: (index: number) => ReactNode;
	addCaption: string;
}) {
	const {
		formState: { errors },
	} = useFormContext();
	const { fields, append, remove } = useFieldArray({
		control,
		name,
	});
	const error = errors[name]?.root?.message?.toString();

	return (
		<Card className="g-form-array">
			<Disclosure summary={label}>
				<div className="g-form-array__summary">
					{fields.map((item, index) => (
						<Card key={item.id} className="g-form-array__field">
							<div className="g-form-array__field-container">
								{children(index)}
								<Button
									className="g-form-array__field-delete-button"
									size="l"
									view="flat-danger"
									onClick={() => remove(index)}
								>
									<Icon data={TrashBin} />
								</Button>
							</div>
							{error ? (
								<p className="g-form-array__field-error">{error}</p>
							) : null}
						</Card>
					))}
					<Button
						size="l"
						view="outlined-action"
						onClick={() => append(appendValue)}
					>
						{addCaption}
					</Button>
				</div>
			</Disclosure>
		</Card>
	);
}
