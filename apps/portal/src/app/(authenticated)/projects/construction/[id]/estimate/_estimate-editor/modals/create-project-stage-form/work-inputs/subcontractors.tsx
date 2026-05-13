import { CounterpartySelect } from '@/app-configuration/form-controls-hooked/counterparty';
import { CounterpartyCategory } from '@manage-easy/sdk/types';

export function EstimateEditorWorkSubcontractors({
	index,
}: {
	index: number;
}) {
	return (
		<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right">
			<span className="block w-full truncate">
				<CounterpartySelect
					name={`works.${index}.subcontractorIds`}
					categories={[CounterpartyCategory.Subcontractor]}
					placeholder="Субподрядчик"
					multiple
					numberValue
					hasClear
					filterable
					size="m"
				/>
			</span>
		</div>
	);
}
