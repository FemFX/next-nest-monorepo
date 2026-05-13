import { EllipsisVertical, Pencil, Picture, TrashBin } from '@gravity-ui/icons';
import {
	Button,
	DefinitionList,
	DropdownMenu,
	Icon,
	Tooltip,
} from '@gravity-ui/uikit';
import { useDisclosure } from '@mantine/hooks';

import { DeleteProjectCoverDialog } from '@/app-configuration/modals/delete-project-cover';
import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import NiceModal from '@ebay/nice-modal-react';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { useUpdateProject } from '@manage-easy/sdk/hooks/projects';
import Image from 'next/image';

export function ProjectCover({
	coverId,
	projectId,
}: { projectId: number; coverId?: string }) {
	const [isOpen, { open, close }] = useDisclosure();

	function onCloseDialog() {
		close();
	}
	const { mutateAsync: updateProject } = useUpdateProject({
		mutation: {
			onSuccess: async () => {
				onCloseDialog();
			},
		},
	});
	const ability = useAbility();
	return (
		<>
			<UploadManagerModal
				isOpen={isOpen}
				options={{
					accept: {
						'image/*': [],
					},
				}}
				onClose={onCloseDialog}
				onSuccess={async (objects) => {
					await updateProject({
						id: projectId,
						data: {
							coverId: objects[0].id,
						},
					});
				}}
			/>
			{coverId ? (
				<div className="relative">
					<div className="relative h-[200px] w-full overflow-hidden rounded shadow-[0_4px_60px_#00000040]">
						<Image
							src={getStorageObjectViewUrl(coverId)}
							width={1920}
							height={1080}
							alt="title"
							className="absolute left-0 top-0 block size-full blur-[10px]"
						/>
						<Image
							src={getStorageObjectViewUrl(coverId)}
							width={1920}
							height={1080}
							alt="title"
							className="relative z-3 mx-auto my-0 block h-full object-contain object-center transition-[0.25s]"
						/>
					</div>
					<DropdownMenu
						size="m"
						switcherWrapperClassName="absolute right-[10px] top-[10px] z-10"
						items={[
							{
								text: 'Заменить',
								iconStart: <Icon data={Picture} size={15} />,
								action: () => open(),
								hidden: !ability.can('update', 'Project'),
							},
							{
								text: 'Удалить',
								iconStart: <Icon data={TrashBin} size={15} />,
								theme: 'danger' as const,
								action: () =>
									NiceModal.show(DeleteProjectCoverDialog, { projectId }),
								hidden: !ability.can('update', 'Project'),
								disabled: !coverId,
							},
						]}
						renderSwitcher={(props) => (
							<Button {...props} size="m">
								<Icon data={EllipsisVertical} size={16} />
							</Button>
						)}
					/>
				</div>
			) : (
				<>
					<DefinitionList>
						<DefinitionList.Item name="Сменить обложку">
							<div className="flex items-center gap-[12px]">
								{EmptyColumnSymbol}
								<Tooltip content="Редактировать" openDelay={0}>
									<Button size="xs" view="flat-secondary" onClick={open}>
										<Icon data={Pencil} size={14} />
									</Button>
								</Tooltip>
							</div>
						</DefinitionList.Item>
					</DefinitionList>
				</>
			)}
		</>
	);
}
