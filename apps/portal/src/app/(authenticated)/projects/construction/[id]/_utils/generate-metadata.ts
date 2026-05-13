import { projectsService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

type Params = Promise<{ id: string }>;

export function generateProjectMetadata(title = 'Проекты') {
	return async function generateMetadata({
		params,
	}: {
		params: Params;
	}): Promise<Metadata> {
		const { id } = await params;
		return projectsService
			.getProjectTitle(Number(id))
			.then(({ data: project }) => ({
				title: `${project.title} | ${title}`,
			}))
			.catch(() => ({}));
	};
}
