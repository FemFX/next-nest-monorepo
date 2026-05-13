'use client';

import { CreateProjectReportButton } from '@/app-configuration/create-buttons/create-report-button';
import { ProjectReportsDataTable } from '@/app-configuration/data-tables/project-reports';
import { Card } from '@/components/ui/card';
import { HelpMark } from '@/components/ui/help-mark';
import { DropdownMenu, Text, useMobile } from '@gravity-ui/uikit';

export const ProjectConstructionReportsPageInner = ({
	projectId,
}: { projectId: number }) => {
	const isMobile = useMobile();
	return (
		<div className="size-full flex flex-col gap-[16px]">
			<Card view="raised" className="py-[16px]">
				<div className="flex items-center justify-between px-[20px]">
					<div className="flex items-center gap-2 py-[5px]">
						<Text variant="subheader-3">Отчеты о ходе строительства</Text>
						<HelpMark>
							Регулярные отчёты прораба и технадзора о ходе строительства,
							<br />
							выполненных работах и этапах проекта.
						</HelpMark>
					</div>
					{isMobile ? (
						<DropdownMenu>
							<DropdownMenu.Item className="list-none! w-full!">
								<CreateProjectReportButton projectId={projectId} />
							</DropdownMenu.Item>
						</DropdownMenu>
					) : (
						<CreateProjectReportButton projectId={projectId} />
					)}
				</div>
			</Card>
			<ProjectReportsDataTable projectId={projectId} />
		</div>
	);
};
