import { SidebarView } from '../types';
import { ChatList } from './chat-list/chat-list';
import { ContactList } from './contact-list/contact-list';

export function SidebarBody({
	view,
	query,
	selectedChatId,
	onSelectChat,
}: {
	view: SidebarView;
	query: string;
	selectedChatId: number | null;
	onSelectChat: (chatId: number) => void;
}) {
	if (view === SidebarView.ChatList) {
		return (
			<ChatList
				query={query}
				selectedChatId={selectedChatId}
				onSelectChat={onSelectChat}
			/>
		);
	}
	return <ContactList query={query} />;
}
