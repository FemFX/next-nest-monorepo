'use client';

import { Comment } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import { SidebarMenuButton } from '@manage-easy/ui';
import { create } from 'zustand/react';
import { ChatDrawer } from '../../header/tools/chat/drawer';

export function SidebarContentChatButton() {
	const { isOpen, setIsOpen } = useChatDrawerStore();

	return (
		<>
			<SidebarMenuButton
				onClick={() => setIsOpen(true)}
				className="cursor-pointer!"
			>
				<div className="flex items-center gap-2">
					<Icon data={Comment} />
					Чат
				</div>
			</SidebarMenuButton>
			<ChatDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
		</>
	);
}

type State = {
	isOpen: boolean;
};

type Actions = {
	setIsOpen: (isOpen: State['isOpen']) => void;
};

export const useChatDrawerStore = create<State & Actions>((set) => ({
	isOpen: false,
	setIsOpen: (isOpen) => set({ isOpen }),
}));
