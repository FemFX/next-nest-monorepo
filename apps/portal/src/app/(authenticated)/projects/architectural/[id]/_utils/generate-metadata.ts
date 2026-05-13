import { architecturalProjectsService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Params = Promise<{ id: string }>;

export function generateProjectMetadata(title = 'Проекты - проектирование') {
	return async function generateMetadata({
		params,
	}: {
		params: Params;
	}): Promise<Metadata> {
		const { id } = await params;
		const project = await architecturalProjectsService
			.getArchitecturalProject(Number(id))
			.then((e) => e.data)
			.catch(() => null);
		if (!project) {
			return notFound();
		}

		return {
			title: `${project.title} | ${title}`,
		};
	};
}
