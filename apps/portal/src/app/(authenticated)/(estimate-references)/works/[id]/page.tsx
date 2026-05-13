import { worksService } from '@manage-easy/sdk/axios';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

import { getResourceTitle } from '@/utils/get-resource-title';

import { Card } from '@/components/ui/card';
import { WorkLayout } from './_components/_layout';
import { WorkInnerPage } from './_components/inner';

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

export default async function WorkPage({ params }: { params: Params }) {
	const { id } = await params;
	const workId = Number(id);

	return (
		<WorkLayout workId={workId}>
			<Card
				view="raised"
				className="h-full overflow-hidden flex flex-col gap-[24px] px-[24px] py-[20px]"
			>
				<ScrollArea className="h-full">
					<WorkInnerPage workId={workId} />
				</ScrollArea>
			</Card>
		</WorkLayout>
	);
}
