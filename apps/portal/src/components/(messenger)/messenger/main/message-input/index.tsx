import { useState } from 'react';

import { Button, TextArea } from '@gravity-ui/uikit';

import { SendHorizonalIcon } from 'lucide-react';

export function MessageInput({ chatId }: { chatId: number }) {
	const [message, setMessage] = useState('');

	async function onClick() {
		if (message.trim() === '') {
			return;
		}
		console.log(chatId);
		// await sendMessage({
		//   chatId,
		//   message: message.trim(),
		// });
	}

	return (
		<div className="relative z-[11] flex w-full max-w-[55rem] items-end px-4 py-0">
			<div className="relative mb-5 flex w-full items-end justify-center">
				<div className="relative z-[1] max-h-[440px] max-w-[calc(100%_-_4rem)] grow rounded-[0.9375rem] rounded-br-none bg-white shadow-[0_1px_2px_rgb(114,114,114,0.251)]">
					<svg
						className="absolute -right-2 bottom-[-0.1875rem] h-5 w-[0.5625rem] text-base transition-opacity duration-200"
						width="9"
						height="20"
					>
						<title>Отправить</title>
						<defs>
							<filter
								x="-50%"
								y="-14.7%"
								width="200%"
								height="141.2%"
								filterUnits="objectBoundingBox"
								id="composerAppendix"
							>
								<feOffset dy="1" in="SourceAlpha" result="shadowOffsetOuter1" />
								<feGaussianBlur
									stdDeviation="1"
									in="shadowOffsetOuter1"
									result="shadowBlurOuter1"
								/>
								<feColorMatrix
									values="0 0 0 0 0.0621962482 0 0 0 0 0.138574144 0 0 0 0 0.185037364 0 0 0 0.15 0"
									in="shadowBlurOuter1"
								/>
							</filter>
						</defs>
						<g fill="none" fillRule="evenodd">
							<path
								d="M6 17H0V0c.193 2.84.876 5.767 2.05 8.782.904 2.325 2.446 4.485 4.625 6.48A1 1 0 016 17z"
								fill="#000"
								filter="url(#composerAppendix)"
							/>
							<path
								d="M6 17H0V0c.193 2.84.876 5.767 2.05 8.782.904 2.325 2.446 4.485 4.625 6.48A1 1 0 016 17z"
								fill="#FFF"
								className="corner"
							/>
						</g>
					</svg>
					<div className="flex">
						<div id="message-input-text" className="relative ml-6 grow">
							<div className="custom-scroll ease-[ease] mr-2 flex h-[56px] max-h-[26rem] min-h-14 items-center overflow-hidden pr-1 transition-[height] duration-100">
								<TextArea
									view="clear"
									placeholder="Сообщение"
									className="!text-[15px]"
									value={message}
									onUpdate={setMessage}
									// disabled={isPending}
								/>
							</div>
						</div>
					</div>
				</div>
				<Button
					type="button"
					view="action"
					size="l"
					aria-label="Написать"
					title="Написать"
					className="ml-[.5rem] flex !size-14 items-center justify-center"
					pin="circle-circle"
					onClick={onClick}
					// loading={isPending}
				>
					<SendHorizonalIcon size={28} color="white" />
				</Button>
			</div>
		</div>
	);
}
