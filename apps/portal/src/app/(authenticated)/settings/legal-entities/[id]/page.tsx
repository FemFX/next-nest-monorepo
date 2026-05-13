import { legalEntitiesService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';
import { CompanyInnerPage } from './_components/inner';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return legalEntitiesService
		.getCompanyLegalEntity(Number(id))
		.then(({ data: { title } }) => ({ title }))
		.catch(() => ({}));
}

export default async function CompanyPage({ params }: { params: Params }) {
	const { id } = await params;

	return (
		<div className="relative flex size-full rounded-[8px] bg-white px-[24px] py-[12px] overflow-hidden">
			<CompanyInnerPage id={Number(id)} />
		</div>
	);
}
