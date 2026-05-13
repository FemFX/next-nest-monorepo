import { NumberInput } from '@manage-easy/hook-forms';

export function EstimateEditorWorkOtherExpenses({ index }: { index: number }) {
	return (
		<div className="box-border flex size-full flex-[0_0_210px] cursor-pointer items-center pr-[22px] [&>span]:text-right">
			<NumberInput
				priceFormat
				name={`works.${index}.otherExpenses`}
				placeholder="Стоимость прочих расходов"
				min={0}
				size="m"
			/>
		</div>
	);
}
