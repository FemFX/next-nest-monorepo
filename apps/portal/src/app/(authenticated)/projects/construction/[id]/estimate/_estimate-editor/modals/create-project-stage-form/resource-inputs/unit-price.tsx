import { NumberInput } from '@manage-easy/hook-forms';

export function EstimateEditorResourceUnitPrice({
	nestIndex,
	index,
}: {
	nestIndex: number;
	index: number;
}) {
	return (
		<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right">
			<NumberInput
				name={`works.${nestIndex}.resources.${index}.unitPrice`}
				placeholder="Введите цену"
				size="m"
				priceFormat
			/>
		</div>
	);
}
