import { useCallback, useEffect, useRef } from 'react';

import { Avatar } from '@gravity-ui/uikit';

import { Message } from './message';
import {
	type MessageDateGroup,
	formatHumanDate,
	preventMessageInputBlur,
} from './utils';

export function MessageListContent({
	messageGroups,
}: {
	messageGroups: MessageDateGroup[];
}) {
	const messageEndRef = useRef<HTMLDivElement>(null);
	const initialLoadRef = useRef(true);

	const scrollToBottom = useCallback((smooth = true) => {
		messageEndRef.current?.scrollIntoView({
			behavior: smooth ? 'smooth' : 'auto',
		});
	}, []);

	useEffect(() => {
		if (initialLoadRef.current) {
			scrollToBottom(false);
			initialLoadRef.current = false;
		} else {
			scrollToBottom(true);
		}
	}, [scrollToBottom]);

	return (
		<div className="mx-auto my-0 flex min-h-full w-full max-w-[55rem] flex-col justify-end pb-0 pl-[1.125rem] pr-4 pt-4">
			{messageGroups.map((dateGroup) => (
				<div
					key={dateGroup.datetime}
					className="flex flex-col gap-1.5"
					onMouseDown={preventMessageInputBlur}
				>
					<div
						key="date-header"
						className="duration-[0.3s] ease-[ease] pointer-events-none sticky top-2.5 z-[9] my-4 cursor-pointer select-none text-center opacity-100 transition-opacity"
						onMouseDown={preventMessageInputBlur}
					>
						<span
							dir="auto"
							className="pointer-events-auto relative z-0 inline-block rounded-[0.9375rem] bg-[#4A8E3A8C] px-2 py-0 text-[calc(15px_-_0.125rem)] font-medium leading-[calc(15px_+_0.2rem)] text-white"
						>
							{formatHumanDate(dateGroup.datetime)}
						</span>
					</div>
					{dateGroup.senderGroups.map((senderGroup, i) => (
						<div
							key={`${senderGroup.sender.name}-${i}`}
							className="relative mb-[.625rem] flex flex-col gap-1.5"
						>
							{!senderGroup.sender.isOutgoing && (
								<div className="pointer-events-none absolute inset-0 z-[2] flex flex-col-reverse">
									<Avatar
										text={senderGroup.sender.name}
										size="l"
										className="sticky bottom-[0.1875rem] top-0 !size-[40px] flex-none overflow-hidden"
									/>
								</div>
							)}
							{senderGroup.messages.map((message, j) => (
								<Message
									key={message.id}
									message={message}
									isFirst={j === 0}
									isLast={j + 1 === senderGroup.messages.length}
								/>
							))}
						</div>
					))}
				</div>
			))}
			<div ref={messageEndRef} />
		</div>
	);
}
