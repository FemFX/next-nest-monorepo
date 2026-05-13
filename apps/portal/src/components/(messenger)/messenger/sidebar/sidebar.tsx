import { useState } from 'react';

import { SidebarView } from '../types';

import { NewChatButton } from './new-chat-button';
import { SidebarBody } from './sidebar-body';
import { SidebarHeader } from './sidebar-header';

export function Sidebar({
	selectedChatId,
	onSelectChat,
}: {
	selectedChatId: number | null;
	onSelectChat: (chatId: number) => void;
}) {
	const [isNewChatButtonShown, setIsNewChatButtonShown] = useState(false);
	const [view, setView] = useState(SidebarView.ChatList);
	const [query, setQuery] = useState('');

	return (
		<div
			onMouseEnter={() => {
				setIsNewChatButtonShown(true);
			}}
			onMouseLeave={() => {
				setIsNewChatButtonShown(false);
			}}
			className="relative flex h-full w-[33vw] min-w-64 max-w-[26.5rem] flex-col overflow-hidden bg-white"
		>
			<SidebarHeader
				query={query}
				setQuery={setQuery}
				view={view}
				onClickBack={() => {
					setView(SidebarView.ChatList);
				}}
				openSettings={() => {
					// TODO
				}}
				openSavedMessages={() => {
					// TODO
				}}
				openContacts={() => {
					setView(SidebarView.SelectContact);
				}}
			/>
			<SidebarBody
				view={view}
				query={query}
				selectedChatId={selectedChatId}
				onSelectChat={onSelectChat}
			/>

			{view === SidebarView.ChatList && (
				<NewChatButton
					onCreateP2P={() => {
						setView(SidebarView.SelectContact);
					}}
					onCreateGroup={() => {
						// TODO
					}}
					onCreateChannel={() => {
						// TODO
					}}
					isShown={isNewChatButtonShown}
				/>
			)}
		</div>
	);
}
