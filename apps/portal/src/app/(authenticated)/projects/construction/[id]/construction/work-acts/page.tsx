import { CreateProjectWorkActButton } from '@/app-configuration/create-buttons/create-project-work-act-button';
import { WorkActsDataTable } from '@/app-configuration/data-tables/work-acts';
import { Card } from '@/components/ui/card';
import { HelpMark } from '@/components/ui/help-mark';
import { Text } from '@gravity-ui/uikit';

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionWorkActsPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return (
		<div className="size-full flex flex-col gap-[16px]">
			<Card view="raised" className="py-[16px]">
				<div className="flex justify-between px-[20px]">
					<div className="flex items-center gap-2 py-[5px]">
						<Text variant="subheader-3">Исполнители работ</Text>
						<HelpMark>
							Назначение субподрядчиков или бригад,
							<br />
							определение перечня и стоимости работ.
						</HelpMark>
					</div>
					<CreateProjectWorkActButton projectId={projectId} />
				</div>
			</Card>
			<WorkActsDataTable projectId={projectId} />
		</div>
	);
}
