import { NumberInput } from '@manage-easy/hook-forms';

export function EstimateEditorWorkQuantity({ index }: { index: number }) {
	return (
		<div className="box-border flex size-full flex-[0_0_100px] cursor-pointer items-center pr-[22px] [&>span]:text-right">
			<NumberInput
				name={`works.${index}.volume`}
				placeholder="Введите объем"
				min={0}
				size="m"
			/>
		</div>
	);
}
