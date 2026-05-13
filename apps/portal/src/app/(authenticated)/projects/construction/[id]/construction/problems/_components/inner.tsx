'use client';

import { useState } from 'react';

import { CreateProjectIssueButton } from '@/app-configuration/create-buttons/create-issue-button';
import { ProjectIssuesDataTable } from '@/app-configuration/data-tables/project-issues';
import { HelpMark } from '@/components/ui/help-mark';
import { Card, DropdownMenu, Text, useMobile } from '@gravity-ui/uikit';
import { Tabs } from '@gravity-ui/uikit/legacy';
import { ProjectIssueType } from '@manage-easy/sdk/types';

export const ProjectProblemsInnerPage = ({
	projectId,
}: { projectId: number }) => {
	const isMobile = useMobile();
	const [tab, setTab] = useState<'all' | 'defects' | 'directives'>('all');

	return (
		<div className="size-full flex flex-col gap-[16px]">
			<Card view="raised" className="py-[16px]">
				<div className="flex items-center justify-between px-[20px]">
					<div className="flex items-center gap-2 py-[5px]">
						<Text variant="subheader-3">Дефекты и предписания</Text>
						<HelpMark>
							Фиксация дефектов, нарушений и предписаний на объекте,
							<br />с указанием ответственных и сроков устранения.
						</HelpMark>
					</div>

					<div className="flex items-center gap-4">
						{isMobile ? (
							<DropdownMenu switcherWrapperClassName="w-full!">
								<DropdownMenu.Item className="list-none! w-full!">
									<CreateProjectIssueButton
										type={ProjectIssueType.Defect}
										projectId={projectId}
									/>
								</DropdownMenu.Item>
								<DropdownMenu.Item className="list-none! w-full! pt-3!">
									<CreateProjectIssueButton
										type={ProjectIssueType.Directive}
										projectId={projectId}
									/>
								</DropdownMenu.Item>
							</DropdownMenu>
						) : (
							<>
								<CreateProjectIssueButton
									type={ProjectIssueType.Defect}
									projectId={projectId}
								/>
								<CreateProjectIssueButton
									type={ProjectIssueType.Directive}
									projectId={projectId}
								/>
							</>
						)}
					</div>
				</div>

				<div className="px-5">
					<Tabs
						activeTab={tab}
						onSelectTab={(e) => setTab(e as 'all' | 'defects' | 'directives')}
						items={[
							{ id: 'all', title: 'Все' },
							{ id: 'defects', title: 'Дефектовки' },
							{ id: 'directives', title: 'Предписания' },
						]}
					/>
				</div>
			</Card>
			<ProjectIssuesDataTable
				type={
					tab === 'all'
						? undefined
						: tab === 'directives'
							? ProjectIssueType.Directive
							: ProjectIssueType.Defect
				}
				projectId={projectId}
			/>
		</div>
	);
};
