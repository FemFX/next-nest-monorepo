import { NumberInput } from '@manage-easy/hook-forms';

export function EstimateEditorResourceQuantity({
	allowDecimal,
}: {
	allowDecimal?: boolean;
}) {
	return (
		<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right">
			<NumberInput
				name="volume"
				placeholder="Введите объем"
				allowDecimal={allowDecimal}
				min={0}
				size="m"
			/>
		</div>
	);
}
