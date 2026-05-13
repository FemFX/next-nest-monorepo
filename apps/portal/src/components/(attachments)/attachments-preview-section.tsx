import { useMemo } from 'react';

import { ChevronUp } from '@gravity-ui/icons';
import { Button, Divider, Icon, Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { For, Show } from '@manage-easy/ui';
import { useDisclosure } from '@mantine/hooks';

import {
	AttachmentPreviewCard,
	type PreviewAttachment,
} from '@/components/(attachments)/attachment-preview-card';
import { UploadPreviewAttachmentButton } from '@/components/(attachments)/upload-preview-attachment-button';

export function AttachmentsPreviewSection({
	attachments,
	setAttachments,
	limit,
	small,
	hideHeader,
	smallGrid,
}: {
	attachments: PreviewAttachment[];
	setAttachments: (attachments: PreviewAttachment[]) => void;
	limit?: number;
	small?: boolean;
	hideHeader?: boolean;
	smallGrid?: boolean;
}) {
	const [showAll, { toggle: toggleShowAll }] = useDisclosure();

	const displayedAttachments = useMemo(
		() =>
			showAll ? attachments : limit ? attachments.slice(0, limit) : attachments,
		[showAll, limit, attachments],
	);
	function handleRenameAttachment(id: string, newTitle: string) {
		setAttachments(
			attachments.map((attachment) =>
				attachment.id === id ? { ...attachment, title: newTitle } : attachment,
			),
		);
	}

	if (attachments.length === 0) {
		return (
			<div>
				<UploadPreviewAttachmentButton
					onUpload={(newAttachments) =>
						setAttachments([...attachments, ...newAttachments])
					}
				/>
			</div>
		);
	}

	return (
		<div>
			{!hideHeader && (
				<div className="sticky top-0 z-100 mb-[12px] flex flex-col gap-[12px] bg-white">
					<Divider />
					<div className="flex items-center justify-between gap-4">
						<Text as="h3" variant="subheader-3">
							Вложения
						</Text>
					</div>
					<Divider />
				</div>
			)}
			<div
				className={cn(
					'grid gap-2',
					small && !smallGrid ? 'grid-cols-10' : 'grid-cols-8',
				)}
			>
				<For each={displayedAttachments}>
					{(attachment) => (
						<AttachmentPreviewCard
							key={attachment.id}
							attachment={attachment}
							onDelete={() =>
								setAttachments(
									attachments.filter((e) => e.id !== attachment.id),
								)
							}
							onRename={(newTitle) =>
								handleRenameAttachment(attachment.id, newTitle)
							}
							small={small}
						/>
					)}
				</For>
				<Show when={displayedAttachments.length > 0}>
					<div className="flex h-full gap-2">
						{limit && (
							<Show when={attachments.length > limit}>
								<Button
									view="outlined"
									size="l"
									className="flex h-full! items-center justify-between"
									onClick={toggleShowAll}
								>
									{showAll ? (
										<Icon data={ChevronUp} />
									) : (
										`Еще +${attachments.length - limit}`
									)}
								</Button>
							</Show>
						)}
						<UploadPreviewAttachmentButton
							vertical
							onUpload={(newAttachments) =>
								setAttachments([...attachments, ...newAttachments])
							}
						/>
					</div>
				</Show>
			</div>
		</div>
	);
}
