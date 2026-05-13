import { getResourceTitle } from '@/utils/get-resource-title';
import { unitMeasuresService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

import { UnitMeasureInnerPage } from './_components/inner';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return unitMeasuresService
		.getUnitMeasure(Number(id))
		.then(({ data: { title } }) => ({
			title: getResourceTitle('Единицы измерения', title),
		}))
		.catch(() => ({}));
}

export default async function UnitMeasurePage({ params }: { params: Params }) {
	const { id } = await params;

	return (
		<div className="relative flex size-full rounded-[8px] bg-white px-[24px] py-[12px] overflow-hidden">
			<UnitMeasureInnerPage id={Number(id)} />
		</div>
	);
}
