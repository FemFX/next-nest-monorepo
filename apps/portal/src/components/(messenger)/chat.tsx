import { useEffect, useMemo, useRef } from 'react';

import { useVirtualizer } from '@tanstack/react-virtual';

import { ChatHeader } from '@/components/(messenger)/chat-header';
import { ChatMessage } from '@/components/(messenger)/chat-message';
import { ChatMessageInput } from '@/components/(messenger)/chat-message-input';

export function Chat({
	id,
	title,
	description,
	onSentMessage,
}: {
	id: number;
	title: string;
	description?: string;
	onSentMessage?: () => void;
}) {
	const parentRef = useRef<HTMLDivElement>(null);

	const messages = useMemo(
		() =>
			[] as {
				id: number;
				title: string;
				time: string;
				isMe: boolean;
				message: string;
			}[],
		[],
	);

	const virtualizer = useVirtualizer({
		count: messages.length,
		getScrollElement: () => parentRef.current,
		estimateSize: () => 45,
		scrollPaddingStart: 12 + 12,
		scrollPaddingEnd: 70 + 12,
		indexAttribute: 'data-row-index',
	});
	const items = virtualizer.getVirtualItems();

	const handleSendMessage = async () => {
		onSentMessage?.();
	};

	useEffect(() => {
		virtualizer.scrollToIndex(messages.length - 1);
	}, [messages.length, virtualizer]);

	return (
		<>
			<ChatHeader title={title} description={description} />
			<div className="h-full overflow-hidden pr-[8px]">
				<div
					className="h-full overflow-auto pl-[20px] pr-[12px]"
					ref={parentRef}
				>
					<div className="flex flex-col gap-[12px] pt-[12px]">
						<div
							className="relative"
							style={{
								height: `${virtualizer.getTotalSize()}px`,
								width: '100%',
								position: 'relative',
							}}
						>
							{items.map((virtualRow) => (
								<div
									key={messages[virtualRow.index].id}
									data-index={virtualRow.index}
									ref={virtualizer.measureElement}
									className="absolute left-0 top-0 w-full py-[6px]"
									style={{
										transform: `translateY(${virtualRow.start}px)`,
									}}
								>
									<ChatMessage
										key={messages[virtualRow.index].id}
										title={messages[virtualRow.index].title}
										time={messages[virtualRow.index].time}
										isMe={messages[virtualRow.index].isMe}
									>
										{messages[virtualRow.index].message}
									</ChatMessage>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
			{/*<p className="text-sm italic text-gray-400">*/}
			{/*  {currentlyTyping.length ? (*/}
			{/*    `${listWithAnd(currentlyTyping)} ${declineWord(*/}
			{/*      currentlyTyping.length,*/}
			{/*      { base: 'печата', one: 'ет...', two: 'ют...', five: 'ют...' }*/}
			{/*    )}`*/}
			{/*  ) : (*/}
			{/*    <>&nbsp;</>*/}
			{/*  )}*/}
			{/*</p>*/}
			<ChatMessageInput chatId={id} onSentMessage={handleSendMessage} />
		</>
	);
}

// const listWithAnd = (list: string[]) => {
//   if (list.length === 0) {
//     return '';
//   }
//   if (list.length === 1) {
//     return list[0];
//   }
//   if (list.length === 2) {
//     return `${list[0]} и ${list[1]}`;
//   }
//   return `${list.slice(0, -1).join(', ')}, и ${list.at(-1)}`;
// };
