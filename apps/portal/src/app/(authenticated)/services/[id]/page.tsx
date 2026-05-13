import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { servicesService } from '@manage-easy/sdk/axios';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServicePageInner } from './_components/inner';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return servicesService
		.getService(Number(id))
		.then(({ data: service }) => ({
			title: `${service.title} | Сервис`,
		}))
		.catch(() => ({}));
}

export default async function ServicePage({ params }: { params: Params }) {
	const { id } = await params;
	const serviceId = Number(id);

	const { data } = await servicesService.getService(serviceId);
	if (!data) {
		return notFound();
	}
	return (
		<>
			<HeaderNavBar title={data.title} />
			<ServicePageInner serviceId={serviceId} />
		</>
	);
}
