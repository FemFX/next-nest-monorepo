import { generateProjectMetadata } from '@/app/(authenticated)/projects/construction/[id]/_utils/generate-metadata';
import { ProjectSettingsInner } from '@/app/(authenticated)/projects/construction/[id]/settings/_components/inner';
import { ScrollArea } from '@manage-easy/ui';

export const generateMetadata = generateProjectMetadata('Настройки');

type Params = Promise<{ id: string }>;

export default async function ProjectSettingsPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;

	return (
		<ScrollArea className="size-full">
			<ProjectSettingsInner projectId={Number(id)} />
		</ScrollArea>
	);
}
