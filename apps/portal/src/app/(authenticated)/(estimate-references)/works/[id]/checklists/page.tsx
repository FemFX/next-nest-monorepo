import { worksService } from '@manage-easy/sdk/axios';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

import { getResourceTitle } from '@/utils/get-resource-title';

import { Card } from '@/components/ui/card';
import { WorkLayout } from '../_components/_layout';
import { CreateChecklistItemButton, WorkChecklists } from './_components/inner';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return worksService
		.getWork(Number(id))
		.then(({ data: { title } }) => ({
			title: getResourceTitle('Работы', title),
		}))
		.catch(() => ({}));
}

export default async function WorkChecklistsPage({
	params,
}: { params: Params }) {
	const { id } = await params;
	const workId = Number(id);

	return (
		<WorkLayout
			workId={workId}
			navBar={{
				top: {
					right: <CreateChecklistItemButton workId={workId} />,
				},
			}}
		>
			<Card view="raised" className="px-[24px] py-[20px]">
				<ScrollArea>
					<WorkChecklists workId={workId} />
				</ScrollArea>
			</Card>
		</WorkLayout>
	);
}
