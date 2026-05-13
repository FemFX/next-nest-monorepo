import { stagesService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

import { Card } from '@/components/ui/card';
import { StageLayout } from './_components/_layout';
import { StageInnerPage } from './_inner';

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
		<StageLayout stageId={stageId}>
			<Card
				view="raised"
				className="overflow-hidden flex flex-col gap-[24px] px-[24px] py-[20px]"
			>
				<StageInnerPage stageId={stageId} />
			</Card>
		</StageLayout>
	);
}
