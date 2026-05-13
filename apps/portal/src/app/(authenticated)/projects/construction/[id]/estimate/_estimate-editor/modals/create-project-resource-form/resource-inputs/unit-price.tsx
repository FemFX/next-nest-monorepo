import { NumberInput } from '@manage-easy/hook-forms';

export function EstimateEditorResourceUnitPrice() {
	return (
		<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right">
			<NumberInput
				name="unitPrice"
				placeholder="Введите цену"
				size="m"
				priceFormat
			/>
		</div>
	);
}
