import { generateProjectMetadata } from '../_utils/generate-metadata';

export const generateMetadata = generateProjectMetadata('Проектирование');

type Params = Promise<{ id: string; architecturalProjectId: string }>;

export default async function ProjectDesignPage({
	params,
}: {
	params: Params;
}) {
	const { id, architecturalProjectId } = await params;
	const projectId = Number(id);

	return (
		<div className="flex h-full flex-col gap-[24px] rounded-[12px] bg-white py-[20px] pl-[12px] pr-[24px]" />
	);
}
