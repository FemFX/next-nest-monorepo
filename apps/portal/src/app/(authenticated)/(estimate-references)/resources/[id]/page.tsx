import { resourcesService } from '@manage-easy/sdk/axios';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

import { getResourceTitle } from '@/utils/get-resource-title';

import { Card } from '@/components/ui/card';
import { ResourceLayout } from './_components/_layout';
import { ResourceInnerPage } from './_components/inner';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return resourcesService
		.getResource(Number(id))
		.then(({ data: { title } }) => ({
			title: getResourceTitle('Ресурсы', title),
		}))
		.catch(() => ({}));
}

export default async function ResourcePage({ params }: { params: Params }) {
	const { id } = await params;
	const resourceId = Number(id);

	return (
		<ResourceLayout resourceId={resourceId}>
			<Card
				view="raised"
				className="h-full overflow-hidden px-[24px] py-[20px]"
			>
				<ScrollArea>
					<ResourceInnerPage resourceId={resourceId} />
				</ScrollArea>
			</Card>
		</ResourceLayout>
	);
}
