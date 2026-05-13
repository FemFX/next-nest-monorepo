import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import type { Metadata } from 'next';
import { SettingsInner } from './_inner';

export const metadata: Metadata = {
	title: 'Настройки',
};

export default function SettingsPage() {
	return (
		<div className="flex h-full w-full flex-col gap-[12px]">
			<Card view="raised" className="flex w-full flex-col px-[24px] py-[16px]">
				<div className="flex items-center justify-between gap-[16px]">
					<Text variant="subheader-3">Основные настройки</Text>
				</div>
			</Card>
			<Card
				view="raised"
				className="size-full relative flex overflow-hidden px-[24px] py-[12px]"
			>
				<SettingsInner />
			</Card>
		</div>
	);
}
