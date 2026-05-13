'use client';

import { documentTemplateScopeMapper } from '@/app-configuration/mappers/document-template-scope';
import { ArchiveConfigurationDocumentTemplateDialog } from '@/app-configuration/modals/archive-document-template';
import { LinkButton } from '@/components/ui/link-button';
import { dynamicComponent } from '@/utils/dynamic-component';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import NiceModal from '@ebay/nice-modal-react';
import {
	Archive,
	ArrowDownToLine,
	ClockArrowRotateLeft,
	FileText,
} from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { Tab, TabList } from '@gravity-ui/uikit';
import { BaseAgGridAdapter, Column } from '@manage-easy/data-table';
import { useGetConfigurationDocumentTemplates } from '@manage-easy/sdk/hooks/documentTemplates';
import { useMemo } from 'react';
import { create } from 'zustand/react';

const FileVersionsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/file-versions').then(
		(e) => e.FileVersionsModal,
	),
);

export function SettingsDocumentsInner() {
	const tab = useStore((store) => store.tab);

	return <TableTab tab={tab} />;
}

export function SettingsDocumentsTabs() {
	const { tab, setTab } = useStore();
	return (
		<TabList value={tab} onUpdate={(e) => setTab(e as 'all' | 'archived')}>
			<Tab value="all">Все</Tab>
			<Tab value="archived">Архивированные</Tab>
		</TabList>
	);
}

type State = {
	tab: 'all' | 'archived';
};

type Action = {
	setTab: (tab: State['tab']) => void;
};

const useStore = create<State & Action>((set) => ({
	tab: 'all' as 'all' | 'archived',
	setTab: (newTab: State['tab']) => set({ tab: newTab }),
}));

interface File {
	id: string;
	title: string;
	category: string;
	fileId: number;
	url: string;
	isArchived: boolean;
}

function TableTab({ tab }: { tab: 'all' | 'archived' }) {
	const { data } = useGetConfigurationDocumentTemplates({
		query: {
			select: (data) =>
				data.map(
					(item) =>
						({
							id: item.id.toString(),
							title: item.title,
							category: documentTemplateScopeMapper[item.scope],
							fileId: item.file.id,
							url: getStorageObjectViewUrl(item.file.object.id),
							isArchived: item.isArchived,
						}) satisfies File,
				),
		},
	});

	const columnDefs = useMemo<Column<File>[]>(
		() => [
			{
				field: 'title',
				headerName: 'Название',
				width: 450,
				cellRenderer: ({ data }: { data: File }) => (
					<div className="flex h-full items-center p-[8px]">
						<LinkButton
							target="_blank"
							download
							href={data.url}
							size="m"
							view="flat-action"
							className="ml-[-12px]"
						>
							<Icon data={FileText} />
							<span>{data.title}</span>
						</LinkButton>
					</div>
				),
			},
			{
				field: 'category',
				headerName: 'Раздел',
				width: 150,
			},
			{
				colId: 'actions',
				width: 200,
				cellRenderer: ({ data }: { data: File }) => (
					<div className="flex items-center justify-end gap-2">
						<Tooltip content="Скачать">
							<LinkButton
								target="_blank"
								download
								href={data.url}
								size="m"
								view="flat-secondary"
							>
								<Icon data={ArrowDownToLine} />
							</LinkButton>
						</Tooltip>
						<Tooltip content="История">
							<Button
								size="m"
								view="flat-secondary"
								onClick={() =>
									NiceModal.show(FileVersionsModal, { fileId: data.fileId })
								}
							>
								<Icon data={ClockArrowRotateLeft} />
							</Button>
						</Tooltip>
						<Tooltip content="Архивировать">
							<Button
								size="m"
								view="flat-secondary"
								onClick={() =>
									NiceModal.show(ArchiveConfigurationDocumentTemplateDialog, {
										documentId: data.id,
									})
								}
							>
								<Icon data={Archive} />
							</Button>
						</Tooltip>
					</div>
				),
			},
		],
		[],
	);

	return (
		<BaseAgGridAdapter
			rowData={tab === 'all' ? data : data?.filter((item) => item.isArchived)}
			columnDefs={columnDefs}
			autoSizeStrategy={{
				type: 'fitGridWidth',
			}}
		/>
	);
}
