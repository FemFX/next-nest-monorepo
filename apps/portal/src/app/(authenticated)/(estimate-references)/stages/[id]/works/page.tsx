import { stagesService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

import { WorksOnStagesDataTable } from '@/app-configuration/data-tables/stage-works';

import { CreateStageWorkButton } from '@/app-configuration/create-buttons/create-stage-work-button';
import { StageLayout } from '../_components/_layout';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return stagesService
		.getStage(Number(id))
		.then(({ data: { title } }) => ({
			title: `${title} | Этапы`,
		}))
		.catch(() => ({}));
}

export default async function StagePage({ params }: { params: Params }) {
	const { id } = await params;
	const stageId = Number(id);

	return (
		<StageLayout
			navBar={{
				top: {
					right: <CreateStageWorkButton stageId={stageId} />,
				},
			}}
			stageId={stageId}
		>
			<WorksOnStagesDataTable stageId={stageId} />
		</StageLayout>
	);
}
