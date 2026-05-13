'use client';

import { useMemo, useState } from 'react';

import { ChevronUp } from '@gravity-ui/icons';
import { Bucket } from '@gravity-ui/illustrations';
import { Button, DropdownMenu, Icon } from '@gravity-ui/uikit';
import { useGetAttachments } from '@manage-easy/sdk/hooks/attachments';
import type { AttachmentableEntity } from '@manage-easy/sdk/types';
import { For, Show, SingleWidget } from '@manage-easy/ui';
import { useDisclosure } from '@mantine/hooks';

import { AttachmentCard } from '@/components/(attachments)/attachment-card';
import { UploadAttachmentButton } from '@/components/(attachments)/upload-attachment-button';
import { WithEmptyScreen } from '@/components/ui/empty-screen';
import { downloadZip } from '@/utils/download-zip';

export function AttachmentsWidget({
	entity,
	entityId,
	limit,
	hideAttachmentButton,
	hideIfEmpty,
}: {
	entity: AttachmentableEntity;
	entityId: number;
	limit?: number;
	hideAttachmentButton?: boolean;
	hideIfEmpty?: boolean;
}) {
	const [showAll, { toggle: toggleShowAll }] = useDisclosure();
	const { data } = useGetAttachments({
		entityId,
		entityType: entity,
	});

	const displayedAttachments = useMemo(
		() => (showAll ? data : limit ? data?.slice(0, limit) : data) ?? [],
		[showAll, limit, data],
	);

	if (hideIfEmpty && data?.length === 0) {
		return null;
	}

	return (
		<SingleWidget
			title="Вложения"
			actions={
				<div className="flex gap-4">
					{!hideAttachmentButton && (
						<UploadAttachmentButton entity={entity} entityId={entityId} />
					)}
					{data && data.length > 0 && (
						<>
							<div className="hidden sm:block">
								<DownloadAttachmentButton ids={data.map((e) => e.id)} />
							</div>
							<div className="block sm:hidden">
								<DropdownMenu popupProps={{ placement: 'left' }}>
									<DropdownMenu.Item>
										<DownloadAttachmentButton ids={data.map((e) => e.id)} />
									</DropdownMenu.Item>
								</DropdownMenu>
							</div>
						</>
					)}
				</div>
			}
		>
			<WithEmptyScreen
				title="Пока что здесь ничего нет"
				description="Добавьте вложения, чтобы начать работу"
				className="h-[400px]"
				isEmpty={displayedAttachments.length === 0}
				cover={<Bucket height={150} />}
			>
				<div className="grid grid-cols-4 gap-2 pt-2 sm:grid-cols-8">
					<For each={displayedAttachments}>
						{(attachment) => (
							<AttachmentCard key={attachment.id} attachment={attachment} />
						)}
					</For>
					{displayedAttachments.length > 0 && (
						<div className="flex h-full gap-2">
							{limit && data && (
								<Show when={data.length > limit}>
									<Button
										view="outlined"
										size="l"
										className="h-full! flex items-center justify-between"
										onClick={toggleShowAll}
									>
										{showAll ? (
											<Icon data={ChevronUp} />
										) : (
											`Еще +${data.length - limit}`
										)}
									</Button>
								</Show>
							)}
							<UploadAttachmentButton
								entity={entity}
								entityId={entityId}
								vertical
							/>
						</div>
					)}
				</div>
			</WithEmptyScreen>
		</SingleWidget>
	);
}

function DownloadAttachmentButton({ ids }: { ids: number[] }) {
	const [isLoading, setIsLoading] = useState(false);
	return (
		<Button
			view="action"
			loading={isLoading}
			onClick={async () => {
				setIsLoading(true);
				await downloadZip({
					apiUrl: 'attachments/download-zip',
					params: { ids: ids.join(',') },
				}).finally(() => {
					setIsLoading(false);
				});
			}}
		>
			Скачать все
		</Button>
	);
}
