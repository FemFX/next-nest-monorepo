'use client';

import { ScrollArea, ScrollBar } from '@manage-easy/ui';
import { SingleWidget } from '@manage-easy/ui';

import { ProjectReportsDataTable } from '@/app-configuration/data-tables/project-reports';

export function ProjectReportsWidget() {
	// const [filter, setFilter] = useState<'all' | 'needMaterials'>('all');

	return (
		<SingleWidget
			title="Отчеты по проектам"
			// actions={
			// 	<RadioButton
			// 		defaultValue={filter}
			// 		onUpdate={setFilter}
			// 		options={[
			// 			{ content: 'Все', value: 'all' },
			// 			{ content: 'Со снабжением', value: 'needMaterials' },
			// 		]}
			// 	/>
			// }
		>
			<ScrollArea className="h-[450px]!">
				<div className="h-[450px]!">
					<ProjectReportsDataTable />
				</div>
				<ScrollBar orientation="horizontal" />
			</ScrollArea>
		</SingleWidget>
	);
}
