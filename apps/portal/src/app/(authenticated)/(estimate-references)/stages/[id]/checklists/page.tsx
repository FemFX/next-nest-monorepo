import { worksService } from '@manage-easy/sdk/axios';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

import { getResourceTitle } from '@/utils/get-resource-title';

import { Card } from '@/components/ui/card';
import { StageLayout } from '../_components/_layout';
import {
	CreateChecklistItemButton,
	StageChecklists,
} from './_components/inner';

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
			title: getResourceTitle('Этапы', title),
		}))
		.catch(() => ({}));
}

export default async function WorkChecklistsPage({
	params,
}: { params: Params }) {
	const { id } = await params;
	const stageId = Number(id);

	return (
		<StageLayout
			stageId={stageId}
			navBar={{
				top: {
					right: <CreateChecklistItemButton stageId={stageId} />,
				},
			}}
		>
			<Card view="raised" className="px-[24px] py-[20px]">
				<ScrollArea>
					<StageChecklists stageId={stageId} />
				</ScrollArea>
			</Card>
		</StageLayout>
	);
}
