import { CreateDocumentTemplateButton } from '@/app-configuration/create-buttons/create-document-template-button';
import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import type { Metadata } from 'next';
import { DocumentsDocsButton } from './_components/docs-button';
import { SettingsDocumentsInner, SettingsDocumentsTabs } from './_inner';

export const metadata: Metadata = {
	title: 'Документы | Настройки',
};

export default async function SettingsDocumentsPage() {
	return (
		<div className="flex h-full w-full flex-col gap-[12px]">
			<Card view="raised" className="flex w-full flex-col px-[24px] py-[16px]">
				<div className="flex items-center justify-between gap-[16px]">
					<div className="flex items-center gap-1.5">
						<Text variant="subheader-3">Шаблоны документов</Text>
						<DocumentsDocsButton />
					</div>
					<CreateDocumentTemplateButton size="m" />
				</div>
				<SettingsDocumentsTabs />
			</Card>
			<Card
				view="raised"
				className="size-full relative flex flex-col overflow-hidden"
			>
				<SettingsDocumentsInner />
			</Card>
		</div>
	);
}
