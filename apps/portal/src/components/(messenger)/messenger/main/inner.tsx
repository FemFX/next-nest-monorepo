import { MainHeader } from './header';
import { MessageInput } from './message-input';
import { MessageList } from './message-list';

export function ChatInner({ chatId }: { chatId: number }) {
	const chat = null as {
		title: string;
		description: string;
		messages: [];
		id: number;
		avatar: string;
	} | null;

	if (!chat) {
		return null;
	}

	return (
		<div className="relative flex size-full flex-col items-center overflow-hidden">
			<MainHeader
				title={chat.title}
				description={chat.description}
				avatar={chat.avatar}
			/>
			<MessageList messages={chat.messages} />
			<MessageInput chatId={chat.id} />
		</div>
	);
}
