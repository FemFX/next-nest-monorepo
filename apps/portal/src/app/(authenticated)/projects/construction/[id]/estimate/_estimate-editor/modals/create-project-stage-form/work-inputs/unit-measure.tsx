import { UnitMeasureSelect } from '@/app-configuration/form-controls-hooked/unit-measure';

export function EstimateEditorWorkUnitMeasure({
	index,
}: {
	index: number;
}) {
	return (
		<div className="box-border flex size-full flex-[0_0_200px] items-center justify-start px-[4px]! pl-5 pr-[22px] text-left [&>div]:mt-0 [&>span]:text-right">
			<span className="block w-full justify-start! truncate text-left!">
				<UnitMeasureSelect
					name={`works.${index}.unitMeasureId`}
					size="m"
					placeholder="ед. из."
					filterable
				/>
			</span>
		</div>
	);
}
