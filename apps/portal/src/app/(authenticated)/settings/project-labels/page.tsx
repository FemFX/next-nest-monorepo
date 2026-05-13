import { CreateProjectLabelButton } from '@/app-configuration/create-buttons/create-project-label-button';
import { ProjectLabelsDataTable } from '@/app-configuration/data-tables/project-labels';
import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Метки проектов',
};

export default async function ProjectLabelsPage() {
	return (
		<div className="flex flex-col gap-[12px] h-full w-full">
			<Card view="raised" className="w-full flex flex-col px-[24px] py-[16px]">
				<div className="flex justify-between items-center gap-[16px]">
					<Text variant="subheader-3">Метки проектов</Text>

					<CreateProjectLabelButton />
				</div>
			</Card>
			<ProjectLabelsDataTable />
		</div>
	);
}
