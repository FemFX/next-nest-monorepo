import { cn } from '@manage-easy/cn';

import { type ApiMessage, formatTime } from './utils';

export function Message({
	message,
	isFirst,
	isLast,
}: {
	message: ApiMessage;
	isFirst: boolean;
	isLast: boolean;
}) {
	return (
		<div
			id={`message-${message.id}`}
			className={cn('relative flex select-text items-end pl-[2.875rem]', {
				'flex-row-reverse': message.isOutgoing,
			})}
		>
			<div
				className={cn(
					'relative px-2 pb-1.5 pt-[0.3125rem] shadow-[0_1px_2px_rgba(114,114,114,0.251)]',
					{
						'bg-[rgb(220,248,197)]': message.isOutgoing,
						'bg-white': !message.isOutgoing,
						'rounded-[0.9375rem]': message.isOutgoing,
						'rounded-br-none': message.isOutgoing && isLast,
						'rounded-l-md rounded-r-[0.9375rem]': !message.isOutgoing,
						'rounded-bl-none': !message.isOutgoing && isLast,
					},
				)}
				dir="auto"
			>
				<div className="max-w-[29rem] text-[15px]" dir="auto">
					{isFirst && !message.isOutgoing && (
						<div className="max-w-full select-none overflow-hidden text-ellipsis text-sm font-bold leading-[calc(14px_+_0.25rem)]">
							{message.senderName}
						</div>
					)}

					{message.content.text}
					<span
						className="relative bottom-auto top-1.5 float-right -mr-1.5 ml-[0.4375rem] flex h-[19px] max-w-[calc(100%_-_0.5rem)] cursor-pointer select-none items-center px-1 py-0 leading-[1.35] text-[rgba(104,108,114,0.75)]"
						dir="ltr"
					>
						<span className="mr-1.5 whitespace-nowrap text-xs">
							{formatTime(message.date * 1000)}
						</span>
					</span>
				</div>
				{isLast && (
					<>
						{!message.isOutgoing && (
							<svg
								width="9"
								height="20"
								className="absolute bottom-[-0.0625rem] left-[-0.562rem] h-[1.125rem] w-[0.5625rem] overflow-hidden !text-[1rem]"
							>
								<defs>
									<filter
										x="-50%"
										y="-14.7%"
										width="200%"
										height="141.2%"
										filterUnits="objectBoundingBox"
										id="messageAppendix"
									>
										<feOffset
											dy="1"
											in="SourceAlpha"
											result="shadowOffsetOuter1"
										/>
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
										d="M3 17h6V0c-.193 2.84-.876 5.767-2.05 8.782-.904 2.325-2.446 4.485-4.625 6.48A1 1 0 003 17z"
										fill="#000"
										filter="url(#messageAppendix)"
									/>
									<path
										d="M3 17h6V0c-.193 2.84-.876 5.767-2.05 8.782-.904 2.325-2.446 4.485-4.625 6.48A1 1 0 003 17z"
										fill="#fff"
										className="corner"
									/>
								</g>
							</svg>
						)}
						{message.isOutgoing && (
							<svg
								width="9"
								height="20"
								className="absolute bottom-[-0.0625rem] right-[-0.551rem] h-[1.125rem] w-[0.5625rem] overflow-hidden text-base"
							>
								<defs>
									<filter
										x="-50%"
										y="-14.7%"
										width="200%"
										height="141.2%"
										filterUnits="objectBoundingBox"
										id="messageAppendix"
									>
										<feOffset
											dy="1"
											in="SourceAlpha"
											result="shadowOffsetOuter1"
										/>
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
										filter="url(#messageAppendix)"
									/>
									<path
										d="M6 17H0V0c.193 2.84.876 5.767 2.05 8.782.904 2.325 2.446 4.485 4.625 6.48A1 1 0 016 17z"
										fill="#dcf8c5"
									/>
								</g>
							</svg>
						)}
					</>
				)}
			</div>
		</div>
	);
}
