'use client';

import { Tabs } from '@gravity-ui/uikit/legacy';
import { ProjectStatus } from '@manage-easy/sdk/types';
import { Show } from '@manage-easy/ui';
import { useQueryState } from 'nuqs';
import { parseAsStringLiteral } from 'nuqs/server';
import { ResourcesTable } from './resource-table';
import { WorksTable } from './work-table';

type Tab = 'works' | 'resources';

export const ProjectEstimateTablePageInner = ({
	projectId,
	projectStatus,
}: { projectId: number; projectStatus: ProjectStatus }) => {
	const [tab, setTab] = useQueryState(
		'tab',
		parseAsStringLiteral(['works', 'resources']).withDefault('works'),
	);
	return (
		<div className='py-[20px]" size-full flex flex-col gap-[6px] overflow-hidden rounded-[12px] bg-white px-[24px]'>
			<Tabs
				activeTab={tab}
				onSelectTab={(e) => setTimeout(() => setTab(e as Tab), 0)}
				items={[
					{ id: 'works', title: 'Работы' },
					{ id: 'resources', title: 'Ресурсы' },
				]}
			/>

			<Show when={tab === 'works'}>
				<WorksTable projectStatus={projectStatus} projectId={projectId} />
			</Show>
			<Show when={tab === 'resources'}>
				<ResourcesTable projectStatus={projectStatus} projectId={projectId} />
			</Show>
		</div>
	);
};
