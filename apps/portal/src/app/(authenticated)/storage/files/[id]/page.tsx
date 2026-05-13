import { filesService } from '@manage-easy/sdk/axios';
import { Metadata } from 'next';
import { FilePageInner } from './_components/inner';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return filesService
		.getFile(Number(id))
		.then(({ data: file }) => ({
			title: `${file.title} | Диск`,
		}))
		.catch(() => ({}));
}

export default async function FilePage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const fileId = Number(id);
	return <FilePageInner id={fileId} />;
}
