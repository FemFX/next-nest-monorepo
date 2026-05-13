'use client';

import { useState } from 'react';

import { Main } from './main/main';
import { Sidebar } from './sidebar/sidebar';

export function MessengerInner() {
	const [chatId, setChatId] = useState<number | null>(null);

	return (
		<div className="relative grid h-screen w-full grid-cols-[auto_1fr] grid-rows-[100%] overflow-hidden text-left">
			<Sidebar onSelectChat={setChatId} selectedChatId={chatId} />
			<Main chatId={chatId} />
		</div>
	);
}
