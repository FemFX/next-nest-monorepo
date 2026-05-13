import { Breadcrumbs } from '@gravity-ui/uikit';
import { useGetStorageItems } from '@manage-easy/sdk/hooks/storage';

export function StorageBreadcrumbs({
	folderId,
	setFolderId,
}: {
	folderId: number;
	setFolderId: (folderId: number) => void;
}) {
	const { data: breadcrumbs, isLoading } = useGetStorageItems(
		{ folderId },
		{
			query: {
				placeholderData: (prev) => prev,
				select: (data) => data.breadcrumbs,
			},
		},
	);

	if (breadcrumbs && !isLoading) {
		return (
			<Breadcrumbs
				className="w-fit max-w-[512px] select-none rounded-[8px]! bg-white px-[10px]! py-[5px]!"
				onAction={(e) => {
					setFolderId(Number(e));
				}}
				showRoot
			>
				{breadcrumbs.map((item) => (
					<Breadcrumbs.Item key={`${item.folderId}`}>
						{item.title}
					</Breadcrumbs.Item>
				))}
			</Breadcrumbs>
		);
	}

	return (
		<Breadcrumbs
			className="w-fit max-w-[512px] rounded-[8px]! bg-white px-[10px]! py-[5px]!"
			onAction={(e) => {
				setFolderId(Number(e));
			}}
			showRoot
		>
			<Breadcrumbs.Item key="loading">Загрузка...</Breadcrumbs.Item>
		</Breadcrumbs>
	);
}
