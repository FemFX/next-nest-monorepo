'use client';

import { useChatDrawerStore } from '@/components/layout/sidebar/content/chat-button';
import { Comment } from '@gravity-ui/icons';
import { ToolButton } from '../tool-button';
import { ChatDrawer } from './drawer';

export function ChatButton() {
	const { isOpen, setIsOpen } = useChatDrawerStore();

	return (
		<>
			<ToolButton icon={Comment} onClick={() => setIsOpen(true)} />
			<ChatDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
		</>
	);
}
