import { ChatInner } from './inner';

export function Main({ chatId }: { chatId: number | null }) {
	return (
		<div className="relative z-[1] flex h-screen w-full min-w-0 justify-center border-l border-solid border-l-[rgb(218,220,224)]">
			<div className="duration-[0.2s] absolute inset-0 z-[-1] overflow-hidden bg-[#99BA92] transition-[background-color] before:absolute before:inset-0 before:origin-[left_center] before:scale-100 before:overflow-hidden before:bg-[url('/images/chat/chat-bg-br.png')] before:bg-cover before:bg-center before:bg-no-repeat before:content-[''] after:absolute after:inset-0 after:bg-[url('/images/chat/chat-bg-pattern-light.png')] after:bg-[510px_auto] after:bg-[top_right] after:bg-repeat after:mix-blend-overlay after:content-['']" />
			{chatId && <ChatInner chatId={chatId} />}
		</div>
	);
}
