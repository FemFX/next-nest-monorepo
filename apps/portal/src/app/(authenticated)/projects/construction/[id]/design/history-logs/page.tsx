import { ScrollArea } from '@manage-easy/ui';
import { generateProjectMetadata } from '../../_utils/generate-metadata';
import { ArchitecturalProjectAuditLogsPageInner } from './_inner';

export const generateMetadata = generateProjectMetadata('Проектирование');

type Params = Promise<{ id: string }>;

export default async function ArchitecturalProjectAuditLogsPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const projectId = Number(id);

	return (
		<ScrollArea className="h-full">
			<div className="flex h-full flex-col gap-[24px] rounded-[12px] bg-white px-[24px] py-[20px]">
				<ArchitecturalProjectAuditLogsPageInner projectId={projectId} />
			</div>
		</ScrollArea>
	);
}
