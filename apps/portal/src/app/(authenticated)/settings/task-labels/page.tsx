import { CreateTaskLabelButton } from '@/app-configuration/create-buttons/create-task-label-button';
import { TaskLabelsDataTable } from '@/app-configuration/data-tables/task-labels';
import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Метки задач',
};

export default async function TaskLabelsPage() {
	return (
		<div className="flex flex-col gap-[12px] h-full w-full">
			<Card view="raised" className="w-full flex flex-col px-[24px] py-[16px]">
				<div className="flex justify-between items-center gap-[16px]">
					<Text variant="subheader-3">Метки задач</Text>

					<CreateTaskLabelButton />
				</div>
			</Card>
			<TaskLabelsDataTable />
		</div>
	);
}
