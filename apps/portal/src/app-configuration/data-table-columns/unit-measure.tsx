import {
	BaseColumn,
	type DataTableColumnOptionalProps,
} from '@manage-easy/data-table';
import type { UnitMeasureEntity } from '@manage-easy/sdk/types';

import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';

export function UnitMeasureColumn({
	value,
}: DataTableColumnOptionalProps<UnitMeasureEntity>) {
	return (
		<BaseColumn
			value={value}
			renderValue={(unitMeasure) => (
				<Link target="_blank" href={routes.unitMeasure(unitMeasure.id)}>
					{unitMeasure.title}
				</Link>
			)}
		/>
	);
}
