import { useMemo } from 'react';

import { MessageListContent } from './content';
import { type ApiMessage, groupMessages, orderBy } from './utils';

export function MessageList({ messages }: { messages: ApiMessage[] }) {
	const messageGroups = useMemo(() => {
		return messages.length
			? groupMessages(orderBy(messages, ['date']))
			: undefined;
	}, [messages]);

	return (
		<div className="custom-scroll duration ease-[ease-out,transform] delay-[300ms_cubic-bezier(0.33, 1, 0.68, 1)] mb-2 w-full flex-1 overflow-x-hidden overflow-y-scroll transition-[bottom]">
			{messageGroups && <MessageListContent messageGroups={messageGroups} />}
		</div>
	);
}
