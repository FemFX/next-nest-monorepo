import { NumberInput } from '@manage-easy/hook-forms';

export function EstimateEditorWorkUnitPrice() {
	return (
		<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right">
			<NumberInput
				priceFormat
				name="unitPrice"
				size="m"
				placeholder="Введите стоимость"
			/>
		</div>
	);
}
