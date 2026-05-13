'use client';

import { StorageDataTable } from '@/app-configuration/data-tables/storage';
import { FolderHeader } from '@/app/(authenticated)/storage/_components/folder-header';
import { StorageBreadcrumbs } from '@/app/(authenticated)/storage/_v2/inner/breadcrumbs';
import { StorageGrid } from '@/app/(authenticated)/storage/_v2/inner/grid';
import { FilterProvider } from '@/components/(storage)/filter.context';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar';
import { Divider, Loader } from '@gravity-ui/uikit';
import { Overlay } from '@manage-easy/ui';
import { parseAsInteger, useQueryState } from 'nuqs';
import { useTransition } from 'react';

export function InnerPage({
	initialFolderId,
}: {
	initialFolderId: number;
	projectId: number;
}) {
	const [isLoading, startTransition] = useTransition();
	const [folderId, setFolderId] = useQueryState(
		'folderId',
		parseAsInteger
			.withDefault(initialFolderId)
			.withOptions({ startTransition, shallow: false, history: 'push' }),
	);

	return (
		<FilterProvider>
			<div className="flex h-full flex-col gap-[16px] overflow-hidden">
				<div className="size-full overflow-hidden">
					<ViewSwitcherPanel
						className="size-full relative flex flex-col rounded-[8px] bg-white"
						id="table"
						views={['grid', 'table']}
					>
						<div className="p-6 py-3">
							<FolderHeader
								folderId={folderId}
								setFolderId={setFolderId}
								hideBackButton={folderId === initialFolderId}
							/>
						</div>
						<Divider />
						<StorageDataTable folderId={folderId} setFolderId={setFolderId} />
					</ViewSwitcherPanel>
					<ViewSwitcherPanel
						className="size-full relative flex flex-col items-stretch justify-stretch rounded-[8px] bg-white"
						id="grid"
						views={['grid', 'table']}
					>
						<div className="p-6 py-3">
							<FolderHeader
								folderId={folderId}
								setFolderId={setFolderId}
								hideBackButton={folderId === initialFolderId}
							/>
						</div>
						<Divider />
						<StorageGrid folderId={folderId} setFolderId={setFolderId} />
						<Overlay visible={isLoading}>
							<Loader size="l" />
						</Overlay>
					</ViewSwitcherPanel>
				</div>
				<StorageBreadcrumbs folderId={folderId} setFolderId={setFolderId} />
			</div>
		</FilterProvider>
	);
}
