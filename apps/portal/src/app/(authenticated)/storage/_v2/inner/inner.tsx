'use client';

import { useTransition } from 'react';

import { StorageDataTable } from '@/app-configuration/data-tables/storage';
import { StorageSearchDialog } from '@/app-configuration/modals/storage-search';
import { FolderHeader } from '@/app/(authenticated)/storage/_components/folder-header';
import { FolderTools } from '@/app/(authenticated)/storage/_components/tools';
import { StorageBreadcrumbs } from '@/app/(authenticated)/storage/_v2/inner/breadcrumbs';
import { StorageGrid } from '@/app/(authenticated)/storage/_v2/inner/grid';
import { FilterProvider } from '@/components/(storage)/filter.context';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import NiceModal from '@ebay/nice-modal-react';
import { Button, Loader } from '@gravity-ui/uikit';
import { Overlay } from '@manage-easy/ui';
import { useQueryState } from 'nuqs';
import { parseAsInteger } from 'nuqs/server';

export function InnerPage() {
	const [isLoading, startTransition] = useTransition();
	const [folderId, setFolderId] = useQueryState(
		'folderId',
		parseAsInteger
			.withDefault(0)
			.withOptions({ startTransition, shallow: false, history: 'push' }),
	);

	return (
		<FilterProvider>
			<HeaderNavBar
				title={
					<FolderHeader
						folderId={folderId}
						setFolderId={setFolderId}
						hideTools
					/>
				}
				top={{
					viewSwitcher: ['grid', 'table'],
					right: <FolderTools folderId={folderId} />,
					search: true,
					left: (
						<Button onClick={() => NiceModal.show(StorageSearchDialog)}>
							Глобальный поиск
						</Button>
					),
				}}
			/>
			<div className="flex h-full flex-col gap-[16px] overflow-hidden">
				<div className="size-full relative overflow-hidden rounded-[8px]">
					<ViewSwitcherPanel
						className="size-full relative flex rounded-[8px] bg-white"
						id="table"
						views={['grid', 'table']}
					>
						<StorageDataTable folderId={folderId} setFolderId={setFolderId} />
					</ViewSwitcherPanel>
					<ViewSwitcherPanel
						className="size-full relative flex rounded-[8px] bg-white"
						id="grid"
						views={['grid', 'table']}
					>
						<StorageGrid folderId={folderId} setFolderId={setFolderId} />
					</ViewSwitcherPanel>
					<Overlay visible={isLoading}>
						<Loader size="l" />
					</Overlay>
				</div>
				<StorageBreadcrumbs folderId={folderId} setFolderId={setFolderId} />
			</div>
		</FilterProvider>
	);
}
