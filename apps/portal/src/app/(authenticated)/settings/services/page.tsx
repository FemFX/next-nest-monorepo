import { CreateServiceButton } from '@/app-configuration/create-buttons/create-service-button';
import { ServicesDataTable } from '@/app-configuration/data-tables/services';
import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Сервисы',
};

export default async function ServicesPage() {
	return (
		<div className="flex h-full w-full flex-col gap-[12px]">
			<Card view="raised" className="flex w-full flex-col px-[24px] py-[16px]">
				<div className="flex items-center justify-between gap-[16px]">
					<Text variant="subheader-3">Сервисы</Text>

					<CreateServiceButton />
				</div>
			</Card>
			<ServicesDataTable />
		</div>
	);
}
