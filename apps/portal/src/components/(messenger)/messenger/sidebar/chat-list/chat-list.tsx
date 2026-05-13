import { ChatListItem } from './chat-list-item';

export function ChatList({
	selectedChatId,
	onSelectChat,
}: {
	query: string;
	selectedChatId: number | null;
	onSelectChat: (_chatId: number) => void;
}) {
	const filteredData = [] as {
		id: number;
		avatar: string;
		title: string;
		lastMessage: { text: string; at: Date };
	}[];
	return (
		<div className="duration-[0.3s] ease-[ease] pointer-events-auto flex h-full flex-col gap-2 overflow-x-hidden overflow-y-scroll px-[0.4375rem] py-2 transition-[scrollbar-color]">
			{filteredData.map((chat) => (
				<ChatListItem
					key={chat.id}
					avatar={chat.avatar}
					title={chat.title}
					lastMessageText={chat.lastMessage.text}
					lastMessageAt={chat.lastMessage.at}
					isActive={chat.id === selectedChatId}
					onClick={() => {
						onSelectChat(chat.id);
					}}
				/>
			))}
		</div>
	);
}
