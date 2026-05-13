import { NumberInput } from '@manage-easy/hook-forms';

export function EstimateEditorWorkUnitPrice({
	index,
}: {
	index: number;
}) {
	return (
		<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right">
			<NumberInput
				priceFormat
				name={`works.${index}.unitPrice`}
				size="m"
				placeholder="Введите стоимость"
			/>
		</div>
	);
}
