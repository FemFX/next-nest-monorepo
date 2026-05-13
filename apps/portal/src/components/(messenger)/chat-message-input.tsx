import { useCallback, useState } from 'react';

import {
	FaceSmile,
	LogoTelegram,
	Microphone,
	Paperclip,
} from '@gravity-ui/icons';
import { Button, Icon, TextArea } from '@gravity-ui/uikit';

export function ChatMessageInput({
	chatId,
	onSentMessage,
}: {
	chatId: number;
	onSentMessage: () => void;
}) {
	const [message, setMessage] = useState('');

	const sendMessage = useCallback(() => {
		if (message === '') return;
		console.log(chatId);
		onSentMessage();
		// insertMutation.mutate({
		//   chatId,
		//   message,
		// });

		setMessage('');
	}, [message, onSentMessage, chatId]);

	return (
		<form
			onSubmit={async (e) => {
				e.preventDefault();
				sendMessage();
			}}
			className="flex h-fit min-h-[70px] w-full items-center gap-[12px] overflow-hidden p-[16px]"
		>
			<div className="flex w-full items-center gap-[4px] rounded-[24px] bg-white">
				<Button
					type="button"
					view="flat-secondary"
					size="xl"
					pin="circle-circle"
				>
					<Icon data={FaceSmile} size={24} />
				</Button>
				<TextArea
					size="l"
					maxRows={5}
					minRows={1}
					placeholder="Введите текст сообщения"
					view="clear"
					value={message}
					onUpdate={setMessage}
					onKeyDown={(e) => {
						if (e.key === 'Enter' && !e.shiftKey) {
							e.preventDefault();
							sendMessage();
						}
					}}
				/>
				<Button
					type="button"
					view="flat-secondary"
					size="xl"
					pin="circle-circle"
				>
					<Icon data={Paperclip} size={24} />
				</Button>
			</div>
			<Button type="submit" view="action" size="xl" pin="circle-circle">
				<Icon data={message === '' ? Microphone : LogoTelegram} size={24} />
			</Button>
		</form>
	);
}
