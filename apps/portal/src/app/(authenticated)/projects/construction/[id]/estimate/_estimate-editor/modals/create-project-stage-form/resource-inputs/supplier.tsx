import { CounterpartySelect } from '@/app-configuration/form-controls-hooked/counterparty';
import { CounterpartyCategory } from '@manage-easy/sdk/types';

export function EstimateEditorResourceSupplier({
	nestIndex,
	index,
}: {
	nestIndex: number;
	index: number;
}) {
	return (
		<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right">
			<span className="block w-full truncate">
				<CounterpartySelect
					name={`works.${nestIndex}.resources.${index}.supplierId`}
					categories={[CounterpartyCategory.Supplier]}
					placeholder="Поставщик"
					hasClear
					filterable
					size="m"
				/>
			</span>
		</div>
	);
}
