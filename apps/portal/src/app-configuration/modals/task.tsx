import { ModalWrapper } from '@/app/(authenticated)/@modal/(...)tasks/[id]/_modal-wrapper';
import { TaskInfoCard } from '@/app/(authenticated)/tasks/[id]/_components/card';
import { TaskDescription } from '@/app/(authenticated)/tasks/[id]/_components/description';
import {
	ReplyToProvider,
	TaskActions,
	TaskActivities,
	TaskChecklists,
	TaskCommentInput,
	TaskHeader,
} from '@/app/(authenticated)/tasks/[id]/_components/inner';
import { AttachmentsSection } from '@/components/(attachments)/attachments-section';
import { Divider } from '@gravity-ui/uikit';
import { AttachmentableEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';

export const TaskModal = ({ taskId }: { taskId: number }) => {
	return (
		<ModalWrapper className="flex h-full gap-[30px] px-[6px] pb-[10px] pt-[20px] max-md:flex-col sm:px-[24px]">
			<ReplyToProvider>
				<div className="flex flex-col gap-[12px] sm:w-[calc(100%-30px-400px)]">
					<TaskHeader taskId={taskId} />
					<ScrollArea className="h-full">
						<div className="flex w-full flex-col gap-[12px] pr-[12px]">
							<TaskDescription taskId={taskId} />
							<TaskActions taskId={taskId} />
							<AttachmentsSection
								entity={AttachmentableEntity.Task}
								entityId={taskId}
								limit={3}
								hideAttachmentButton
								hideIfEmpty
							/>
							<TaskChecklists taskId={taskId} />
							<TaskActivities taskId={taskId} />
						</div>
					</ScrollArea>
					<Divider />
					<TaskCommentInput taskId={taskId} />
				</div>
				<TaskInfoCard taskId={taskId} className="md:w-[400px]" />
			</ReplyToProvider>
		</ModalWrapper>
	);
};
