'use client';

import {
	ChevronsCollapseUpRight,
	ChevronsExpandUpRight,
} from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { SingleWidget } from '@manage-easy/ui';
import { useFullscreen } from '@mantine/hooks';
import dynamic from 'next/dynamic';

const ProjectGanttView = dynamic(
	() =>
		import('@/components/gantt-project-view').then((e) => e.ProjectGanttView),
	{ ssr: false },
);

export function ProjectPipelineWidget({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	const { ref, toggle, fullscreen } = useFullscreen();

	return (
		<div ref={ref} className={className}>
			<SingleWidget
				title="График строительства"
				actions={
					<Tooltip
						content={fullscreen ? 'Свернуть' : 'Развернуть'}
						openDelay={0}
					>
						<Button size="s" view="outlined" onClick={toggle}>
							<Icon
								size={12}
								data={
									fullscreen ? ChevronsCollapseUpRight : ChevronsExpandUpRight
								}
							/>
						</Button>
					</Tooltip>
				}
			>
				<div className="h-[400px]">
					<ProjectGanttView zoom="Месяц" projectId={projectId} />
				</div>
			</SingleWidget>
		</div>
	);
}
