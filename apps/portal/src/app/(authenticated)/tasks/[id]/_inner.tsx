'use client';

import { AttachmentsSection } from '@/components/(attachments)/attachments-section';
import { Divider } from '@gravity-ui/uikit';
import { AttachmentableEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import { TaskInfoCard } from './_components/card';
import {
	ReplyToProvider,
	TaskActions,
	TaskActivities,
	TaskChecklists,
	TaskHeader,
} from './_components/inner';

export const TaskPageInner = ({ taskId }: { taskId: number }) => {
	return (
		<ReplyToProvider>
			<div className="flex h-full flex-col overflow-hidden rounded-[12px] bg-white">
				<div className="flex h-full gap-[30px] overflow-hidden px-[20px] py-[16px] max-md:flex-col max-md:overflow-y-scroll">
					<div className="flex flex-col gap-[12px] md:w-[calc(100%-30px-500px)]">
						<TaskHeader taskId={taskId} />
						<ScrollArea className="h-full">
							<div className="flex w-full flex-col gap-[12px] pr-[12px]">
								{/* <TaskDescription taskId={taskId} /> */}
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
						{/* <TaskCommentInput taskId={taskId} /> */}
					</div>
					<TaskInfoCard taskId={taskId} />
				</div>
			</div>
		</ReplyToProvider>
	);
};
