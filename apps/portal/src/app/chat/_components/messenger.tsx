'use client';

import {
	Icon12Cancel,
	Icon16MoreHorizontal,
	Icon16Reply,
	Icon20BookmarkOutline,
	Icon20Cancel,
	Icon24Cancel,
	Icon24DocumentListOutline,
	Icon24DocumentOutline,
	Icon24DocumentTextOutline,
	Icon24MoreHorizontal,
	Icon24SearchOutline,
	Icon24Send,
	Icon24WriteOutline,
	Icon28MagnifierPlus,
} from '@vkontakte/icons';
import {
	Avatar,
	Cell,
	Group,
	Search,
	Spinner,
	Subhead,
	Tooltip,
} from '@vkontakte/vkui';
import './styles.css';
import { PreviewAttachment } from '@/components/(attachments)/attachment-preview-card';
import { UploadPreviewAttachmentButton } from '@/components/(attachments)/upload-preview-attachment-button';
import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { useChatDrawerStore } from '@/components/layout/sidebar/content/chat-button';
import { useUser } from '@/components/providers/session.provider';
import { apiClient } from '@/lib/api-client';
import dayjs from '@/lib/dayjs';
import { routes } from '@/lib/routes';
import { filterItems, fuseOptions } from '@/utils/fuse';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import { TrashBin, Xmark } from '@gravity-ui/icons';
import {
	Button,
	DropdownMenu,
	Icon,
	TextArea,
	TextInput,
} from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { declineWord } from '@manage-easy/decline-word';
import { Show } from '@manage-easy/gravity-ui-extended';
import { useGetUsers } from '@manage-easy/sdk/hooks/users';
import { UserEntity } from '@manage-easy/sdk/types';
import { formatFileSize } from '@manage-easy/utils';
import { useDisclosure, useHotkeys, useInViewport } from '@mantine/hooks';
import { MessageEntity, PeerEntity, PeerType } from '@repo/api-contracts';
import { useQueryClient } from '@tanstack/react-query';
import { AvatarProps } from '@vkontakte/vkui';
import { throttle } from 'lodash';
import { nanoid } from 'nanoid';
import Link from 'next/link';
import {
	CSSProperties,
	Dispatch,
	Fragment,
	ReactNode,
	SetStateAction,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from 'react';
import { useDropzone } from 'react-dropzone';
import io, { Socket } from 'socket.io-client';
import { create } from 'zustand/react';

const THROTTLE_DELAY = 1000; // 1 секунда

export function Messenger() {
	return (
		<div className="MEApp MEAppConfig MEConfig MEAppConfig__withoutBubbles">
			<div className="MEApp__route">
				<Left />
				<div className="MEApp__content">
					<div className="RightPanelContainer ConvoMain__rightPanelContainer">
						<div className="RightPanelContainer__mainContent">
							<Main />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function Left() {
	const view = useStore((store) => store.leftView);

	return (
		<div className="CollapsibleContainer CollapsibleContainer--inited w-[400px]">
			<div className="CollapsibleContainer__wrapper">
				<div className="CollapsibleContainer__content w-[400px]">
					<div className="MEAppMainPanel MEAppMainPanel--collapsible MEApp__mainPanel">
						{view === 'peers' ? <LeftPeers /> : <LeftCreateChat />}
					</div>
				</div>
			</div>
		</div>
	);
}
function createFavoritePeer(user: UserEntity) {
	return {
		id: user.id,
		title: 'Избранное',
		lastMessage: null,
		type: PeerType.Self,
		avatarUrl: null,
		participants: [
			{
				user: {
					id: user.id,
					displayName: user.displayName || 'Вы',
				},
				lastReadAt: new Date(),
			},
		],
	};
}
function LeftPeers() {
	const user = useUser();
	const queryClient = useQueryClient();

	const { data: peers = [] } = apiClient.peers.getPeers.useQuery({
		queryKey: ['peers', 'getPeers'],
		select: useCallback(
			(data: { body: PeerEntity[] }) => {
				const basePeers = data.body.map((peer) => ({
					id: peer.id,
					title: peer.title,
					type: peer.type,
					lastMessage: peer.lastMessage
						? {
								text: peer.lastMessage.text,
								date: new Date(peer.lastMessage.createdAt),
								sender:
									user.id === peer.lastMessage.senderId
										? 'Вы'
										: peer.lastMessage.senderName,
							}
						: null,
					participants: peer.participants,
					avatarUrl: null,
				}));

				const hasSelfPeer = basePeers.some((p) => p.type === PeerType.Self);
				return hasSelfPeer
					? basePeers
					: [createFavoritePeer(user as unknown as UserEntity), ...basePeers];
			},
			[user],
		),
	});

	const socket = usePeerSocket();

	useEffect(() => {
		if (!socket) return;

		// biome-ignore lint/suspicious/noExplicitAny: <explanation>
		const handleNewMessage = (newMessage: any) => {
			queryClient.setQueryData(
				['peers', 'getPeers'],
				(prev: { body: PeerEntity[] } | undefined) => {
					if (!prev) return prev;

					return {
						body: prev.body.map((peer) => {
							if (peer.id !== newMessage.peerId) return peer;

							return {
								...peer,
								lastMessage: {
									...newMessage,
									senderName:
										newMessage.senderId === user.id
											? 'Вы'
											: newMessage.senderName,
									createdAt: new Date(newMessage.createdAt),
								},
							};
						}),
					};
				},
			);
		};

		socket.on('newLastMessage', handleNewMessage);
		return () => {
			socket.off('newLastMessage', handleNewMessage);
		};
	}, [socket, user.id, queryClient]);

	const sortedPeers = useMemo(() => {
		return [...peers].sort((a, b) => {
			const aTime = a.lastMessage?.date?.getTime() || 0;
			const bTime = b.lastMessage?.date?.getTime() || 0;
			return bTime - aTime;
		});
	}, [peers]);
	const { setIsOpen } = useChatDrawerStore();
	return (
		<section
			className="ConvoList MEApp__convoList"
			tabIndex={-1}
			style={
				{
					'--separator-height': '1px',
					'--separator-margin': '8px',
				} as CSSProperties
			}
		>
			<div className="ConvoList__header">
				<div className="ConvoList__headerContent">
					<div className="vkmListHeader gap-0!">
						<div className="vkmListHeader__title text-[18px]!">
							Управляй Легко: Мессенджер
						</div>
						<div className="sm:hidden">
							<Button
								size="l"
								view="outlined"
								pin="circle-circle"
								className="ml-1.5! sm:hidden! !bg-white"
								onClick={() => setIsOpen(false)}
							>
								<Icon data={Xmark} />
							</Button>
						</div>
						<div className="vkmListHeader__after">
							<div className="ConvoList__topMenu">
								<StartDialogButton />
							</div>
						</div>
					</div>
					<Search
						aria-label="Поиск по чатам и сообщениям"
						placeholder="Поиск"
						className="ConvoList__search pt-0! px-2!"
					/>
				</div>
			</div>
			<div className="ConvoList__items">
				<div className="size-full relative overflow-hidden">
					<div
						className="ConvoList__itemsWrapper size-full max-w-inherit max-h-inherit overflow-y-auto overflow-x-hidden"
						tabIndex={-1}
					>
						<div className="ConvoList__scrollbar-content h-min w-full">
							<section className="ConvoList__organiserSection">
								<div className="ConvoList__item ConvoList__item--separator VirtualScrollItem" />
								{sortedPeers.map((peer) => (
									<ChatListItem
										key={peer.id}
										id={peer.id}
										title={peer.title}
										lastMessage={peer.lastMessage}
										avatarUrl={peer.avatarUrl}
										participants={peer.participants}
										type={peer.type}
									/>
								))}
							</section>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

function LeftCreateChat() {
	const [title, setTitle] = useState('');
	const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
	const setLeftView = useStore((store) => store.setLeftView);
	const setCurrentPeerId = useStore((store) => store.setCurrentPeerId);
	const setCurrentPeerType = useStore((store) => store.setCurrentPeerType);

	const tsrQueryClient = apiClient.useQueryClient();

	const createChatMutation = apiClient.peers.createPeer.useMutation({
		onSuccess: (newPeer) => {
			setTitle('');
			setSelectedUsers([]);

			setCurrentPeerType(newPeer.body.type);
			setCurrentPeerId(newPeer.body.id);

			setLeftView('peers');
		},
		onSettled: () => {
			tsrQueryClient.invalidateQueries({ queryKey: ['peers', 'getPeers'] });
		},
	});

	const handleCreateChat = () => {
		if (!title || selectedUsers.length < 1) return;

		createChatMutation.mutate({
			body: {
				title,
				type: 'Group',
				participantIds: selectedUsers,
			},
		});
	};

	return (
		<div className="MainPanel MEApp__panel MainPanel--fade-enter-done">
			<div className="MainPanel__header h-[54px]!">
				<div className="MainPanel__title text-[18px]!">Создание чата</div>
				<div className="MainPanel__actions">
					<CloseCreateChatButton />
				</div>
			</div>
			<div className="MainPanel__content">
				<div className="ChatCreation">
					<div className="ChatCreation__form pt-0! pr-[16px]!">
						<TextInput
							value={title}
							onUpdate={setTitle}
							size="l"
							label="Название: "
							placeholder="Введите название чата"
							autoFocus
						/>
					</div>
					<div className="ChatCreation__selector">
						<div className="ChatCreation__picker">
							<LeftCreateChatUsersPicker
								selectedUsers={selectedUsers}
								setSelectedUsers={setSelectedUsers}
							/>
						</div>
					</div>
					<div className="ChatCreation__footer">
						<Button
							view="action"
							size="l"
							type="button"
							disabled={selectedUsers.length < 1 || !title}
							onClick={handleCreateChat}
						>
							Создать чат
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
}

function LeftCreateChatUsersPicker({
	selectedUsers,
	setSelectedUsers,
}: { selectedUsers: number[]; setSelectedUsers: (value: number[]) => void }) {
	const [searchQuery, setSearchQuery] = useState('');

	const user = useUser();

	const { data: users } = useGetUsers();

	const filteredUsers = useMemo(
		() =>
			filterItems(users?.filter((u) => u.id !== user.id) ?? [], searchQuery, {
				...fuseOptions,
				keys: ['displayName'],
			}),
		[users, user.id, searchQuery],
	);

	return (
		<div className="PeersPicker ChatCreation__picker">
			<Search
				value={searchQuery}
				onChange={(e) => setSearchQuery(e.target.value)}
				placeholder="Введите имя пользователя"
			/>
			<Group>
				{filteredUsers.map((u) => (
					<Cell
						key={u.id}
						Component="label"
						before={
							<AppAvatar
								size={36}
								entityId={u.id}
								entityName={u.displayName}
								src={u.avatarId ? `/view/${u.avatarId}` : undefined}
							/>
						}
						after={
							<Cell.Checkbox
								checked={selectedUsers.includes(u.id)}
								onChange={() =>
									setSelectedUsers(
										selectedUsers.includes(u.id)
											? selectedUsers.filter((id) => id !== u.id)
											: [...selectedUsers, u.id],
									)
								}
							/>
						}
					>
						{u.displayName}
					</Cell>
				))}
			</Group>
		</div>
	);
}

function CloseCreateChatButton() {
	const setView = useStore((store) => store.setLeftView);
	return (
		<Tooltip title="Закрыть" appearance="black">
			<div>
				<Button
					type="button"
					view="flat-secondary"
					size="l"
					onClick={() => setView('peers')}
				>
					<Button.Icon>
						<Icon24Cancel />
					</Button.Icon>
				</Button>
			</div>
		</Tooltip>
	);
}

function ChatListItem({
	id,
	title,
	lastMessage,
	avatarUrl,
	participants,
	type,
}: {
	id: number;
	title: string;
	lastMessage?: {
		text: string;
		date: Date;
		sender: string;
	} | null;
	avatarUrl?: string | null;
	type: PeerType;
	participants: {
		user: {
			id: number;
			displayName: string;
			avatarId?: string | null | undefined;
		};
		lastReadAt: Date;
	}[];
}) {
	const user = useUser();
	const currentPeerId = useStore((store) => store.currentPeerId);
	const setCurrentPeerId = useStore((store) => store.setCurrentPeerId);
	const setCurrentPeerType = useStore((store) => store.setCurrentPeerType);
	const setCurrentLastReadAt = useStore((store) => store.setCurrentLastReadAt);

	return (
		<div className="ConvoList__item VirtualScrollItem" role="presentation">
			<div role="presentation" className="ConvoListItemWrapper">
				<button
					type="button"
					className={cn('ConvoListItem ConvoListItem--click', {
						'ConvoListItem--selected': id === currentPeerId,
					})}
					onClick={() => {
						setCurrentPeerId(id);
						setCurrentPeerType(type);
						const lastReadAt = participants.find(
							(p) => p.user.id === user.id,
						)?.lastReadAt;
						setCurrentLastReadAt(lastReadAt ? new Date(lastReadAt) : null);
					}}
					aria-setsize={-1}
				>
					<div className="ConvoListItem__avatar">
						<Show when={type === PeerType.Self}>
							<SelfAvatar />
						</Show>
						<Show when={type !== PeerType.Self}>
							<AppAvatar
								size={48}
								src={avatarUrl ?? undefined}
								entityName={title}
								entityId={Math.abs(id)}
							/>
						</Show>
					</div>
					<header className="ConvoListItem__header">
						<div className="ConvoTitle ConvoTitle--singleLine">
							<div className="ConvoTitle__title">
								<h3 className="ConvoTitle__author" title={title}>
									{title}
								</h3>
							</div>
						</div>
					</header>
					{lastMessage ? (
						<div className="ConvoListItem__message" title={lastMessage.text}>
							<span className="ConvoListItem__text">
								<span className="ConvoListItem__author">
									{lastMessage.sender}:
								</span>
								<span className="MessagePreview">{lastMessage.text}</span>
							</span>
							<time
								className="ConvoListItem__date"
								aria-label={dayjs(lastMessage.date).format(
									'D MMMM YYYY [в] HH:mm',
								)}
							>
								<span aria-hidden="true">
									· {dayjs(lastMessage.date).format('D MMM YYYY')}
								</span>
							</time>
						</div>
					) : (
						<div className="ConvoListItem__message">
							<span className="ConvoListItem__text">
								<span className="MessagePreview">Создан чат</span>
							</span>
							{/*<time*/}
							{/*  className="ConvoListItem__date"*/}
							{/*  aria-label={dayjs(lastMessage.date).format(*/}
							{/*    'D MMMM YYYY [в] HH:mm',*/}
							{/*  )}*/}
							{/*>*/}
							{/*	<span aria-hidden="true">*/}
							{/*		· {dayjs(lastMessage.date).format('D MMM YYYY')}*/}
							{/*	</span>*/}
							{/*</time>*/}
						</div>
					)}
					<div className="ConvoListItem__icons" />
				</button>
			</div>
		</div>
	);
}

function StartDialogButton() {
	const setView = useStore((store) => store.setLeftView);

	return (
		<Tooltip title="Начать общение" appearance="black">
			<div>
				<Button
					type="button"
					view="flat-secondary"
					size="l"
					onClick={() => setView('create-chat')}
				>
					<Button.Icon>
						<Icon24WriteOutline />
					</Button.Icon>
				</Button>
			</div>
		</Tooltip>
	);
}

function Main() {
	const currentPeerId = useStore((store) => store.currentPeerId);
	if (!currentPeerId) {
		return null;
	}

	return (
		<main className="ConvoMain" tabIndex={-1}>
			<ChatHeader currentPeerId={currentPeerId} />
			<ChatMain currentPeerId={currentPeerId} />
		</main>
	);
}

function ChatHeader({ currentPeerId }: { currentPeerId: number }) {
	const { data: currentPeer } = apiClient.peers.getPeer.useQuery({
		queryKey: ['peers', 'getPeer', currentPeerId],
		queryData: {
			params: {
				peerId: currentPeerId,
			},
		},
		select: (data) =>
			data.body
				? {
						id: data.body.id,
						title: data.body.title,
						description:
							data.body.type === 'Group'
								? `${data.body.participants.length} ${declineWord(data.body.participants.length, { base: 'участник', two: 'а', five: 'ов' })}`
								: null,
						avatarUrl: null,
						type: data.body.type,
					}
				: null,
	});

	return (
		<header className="ConvoHeader">
			<ClosePeerButton />
			<button
				type="button"
				className="ConvoHeader__info"
				aria-label="Показать информацию о чате"
			>
				<div className="ConvoHeader__avatar" role="img">
					{currentPeer ? (
						<>
							<Show when={currentPeer.type === PeerType.Self}>
								<SelfAvatar size={32} />
							</Show>
							<Show when={currentPeer.type !== PeerType.Self}>
								<AppAvatar
									size={32}
									src={currentPeer.avatarUrl ?? undefined}
									entityName={currentPeer.title}
									entityId={Math.abs(currentPeer.id)}
								/>
							</Show>
						</>
					) : (
						<Spinner size="l" />
					)}
				</div>
				<div className="ConvoHeader__infoContainer">
					<div className="ConvoTitle ConvoHeader__title ConvoTitle--singleLine">
						<div className="ConvoTitle__title">
							<h2 className="ConvoTitle__author" title={currentPeer?.title}>
								{currentPeer?.title ?? 'Загрузка...'}
							</h2>
						</div>
					</div>
					{currentPeer?.description && (
						<Subhead weight="3" className="ConvoHeader__status">
							{currentPeer.description}
						</Subhead>
					)}
				</div>
			</button>
			<div className="ConvoHeader__controls" role="toolbar">
				<Tooltip title="Поиск по чату" appearance="black">
					<div>
						<Button type="button" view="flat-secondary" size="l">
							<Button.Icon>
								<Icon24SearchOutline />
							</Button.Icon>
						</Button>
					</div>
				</Tooltip>
				<Tooltip title="Еще" appearance="black">
					<div>
						<Button type="button" view="flat-secondary" size="l">
							<Button.Icon>
								<Icon24MoreHorizontal />
							</Button.Icon>
						</Button>
					</div>
				</Tooltip>
			</div>
		</header>
	);
}

function ClosePeerButton() {
	const setCurrentPeerId = useStore((store) => store.setCurrentPeerId);

	return (
		<Tooltip title="Закрыть" appearance="black">
			<div className="mr-[8px]!">
				<Button
					type="button"
					view="flat-secondary"
					size="l"
					onClick={() => setCurrentPeerId(null)}
				>
					<Button.Icon>
						<Icon24Cancel />
					</Button.Icon>
				</Button>
			</div>
		</Tooltip>
	);
}

function ChatMain({ currentPeerId }: { currentPeerId: number }) {
	const user = useUser();
	const { data: currentPeer } = apiClient.peers.getPeer.useQuery({
		queryKey: ['peers', 'getPeer', currentPeerId],
		queryData: {
			params: {
				peerId: currentPeerId,
			},
		},
		select: (data) =>
			data.body
				? {
						participants: data.body.participants,
					}
				: null,
	});
	const [messages, setMessages] = useState<MessageEntity[]>([]);
	const [replyTo, setReplyTo] = useState<MessageEntity | undefined>(undefined);
	const setCurrentLastReadAt = useStore((store) => store.setCurrentLastReadAt);
	const queryClient = apiClient.useQueryClient();
	const { isOpen: isChatOpen } = useChatDrawerStore();
	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		queryClient.invalidateQueries({
			queryKey: ['peers', 'getPeer', currentPeerId],
		});
		const lastReadAt = currentPeer?.participants.find(
			(p) => p.user.id === user.id,
		)?.lastReadAt;
		setCurrentLastReadAt(lastReadAt ? new Date(lastReadAt) : null);
	}, [isChatOpen]);

	const socket = usePeerSocket();

	useEffect(() => {
		if (!socket) return;
		setTimeout(() => {
			socket.emit('joinPeer', { peerId: currentPeerId });
		}, 100);
		socket.on('initMessages', (initialMessages) => {
			setMessages(initialMessages);
		});
		socket.on('newMessage', (newMessage) => {
			setMessages((previous) => [...previous, newMessage]);
		});
		socket.on('deleteMessage', (deletedMessage) => {
			setMessages((previous) =>
				previous.filter((m) => m.id !== deletedMessage.id),
			);
		});
		return () => {
			socket.off('initMessages');
			socket.off('newMessage');
			socket.off('deleteMessage');
		};
	}, [socket, currentPeerId]);

	const [attachments, setAttachments] = useState<PreviewAttachment[]>([]);
	const [isOpen, { open, close }] = useDisclosure();
	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		onDrop: () => {
			// TODO: реализовать обработку перетащенных файлов
		},
		noClick: true,
	});
	useEffect(() => {
		if (isDragActive) {
			open();
		}
	}, [isDragActive, open]);

	return (
		<>
			<div className="ConvoMain__themeWrapper" {...getRootProps()}>
				<div className="ConvoMain__banners" />
				<div className="ConvoMain__popupWrapper">
					<ChatHistory
						setReplyTo={setReplyTo}
						peerId={currentPeerId}
						messages={messages}
					/>
					<Composer
						setReplyTo={setReplyTo}
						replyTo={replyTo}
						socket={socket}
						currentPeerId={currentPeerId}
						attachments={attachments}
						setAttachments={setAttachments}
					/>
				</div>
			</div>
			<UploadManagerModal
				isOpen={isOpen}
				onClose={close}
				onSuccess={(objects) =>
					setAttachments((prev) => [
						...prev,
						...objects.map((object) => ({
							id: nanoid(),
							hash: object.hash,
							title: object.originalFilename,
							extension: object.extension,
							objectId: object.id,
							size: Number(object.size),
							mimeType: object.mimeType,
							thumbnail: object.hasThumbnail
								? `thumbnails/${object.id}`
								: undefined,
						})),
					])
				}
				options={{ multiply: true }}
			/>
		</>
	);
}

function Composer({
	currentPeerId,
	socket,
	replyTo,
	setReplyTo,
	attachments,
	setAttachments,
}: {
	currentPeerId: number;
	socket: Socket | null;
	replyTo: MessageEntity | undefined;
	setReplyTo: (replyTo: MessageEntity | undefined) => void;
	attachments: PreviewAttachment[];
	setAttachments: Dispatch<SetStateAction<PreviewAttachment[]>>;
}) {
	const tsrQueryClient = apiClient.useQueryClient();
	const [value, setValue] = useState('');

	useHotkeys([['mod+enter', send]]);

	function send() {
		if (!value.trim() && attachments.length === 0) return;
		if (socket) {
			socket.emit('sendMessage', {
				peerId: currentPeerId,
				text: value,
				replyToId: replyTo?.id,
				attachments: attachments.map((e, i) => ({
					order: i + 1,
					title: e.title,
					objectId: e.objectId,
				})),
			});
			tsrQueryClient.invalidateQueries({ queryKey: ['peers', 'getPeers'] });
		}
		setValue('');
		setAttachments([]);
		setReplyTo(undefined);
	}

	const renderAttachment = (attachment: PreviewAttachment) => {
		const removeAttachment = () => {
			setAttachments((prev) =>
				prev.filter((item) => item.id !== attachment.id),
			);
		};

		const renderFileCard = (iconClass: string, fileType: string) => (
			<div className="ComposerAttachCard">
				<figure className="ComposerAttachCard__icon">
					<div
						className={`ComposerAttachCardIcon ${iconClass}`}
						data-ext={fileType}
					>
						<Icon24DocumentOutline />
					</div>
				</figure>
				<div className="ComposerAttachCard__text">
					<span className="ComposerAttachCard__main ComposerAttachCard--overflowEllipsis">
						{attachment.title}
					</span>
					<span className="ComposerAttachCard__secondary ComposerAttachCard--overflowEllipsis">
						{formatFileSize(BigInt(attachment.size), true, 2)}
					</span>
				</div>
			</div>
		);

		if (attachment.thumbnail) {
			return (
				<li
					key={attachment.id}
					className="ComposerDraggableAttach ComposerAttaches__item"
					data-item-type="photos"
					data-item-index="0"
				>
					<div>
						<div className="ComposerAttachPhoto">
							<div className="ComposerAttachPreview">
								<img
									src={getStorageObjectViewUrl(attachment.thumbnail)}
									alt={attachment.title}
									className="ComposerAttachPreview__img"
								/>
							</div>
							<div className="ComposerAttachToolsContainer">
								<div className="ComposerAttachTools">
									<a
										data-fancybox="gallery"
										aria-label="Открыть"
										className="ComposerAttachToolsItem"
										href={getStorageObjectViewUrl(
											`thumbnails/${attachment.objectId}`,
										)}
									>
										<Icon28MagnifierPlus />
									</a>
								</div>
							</div>
						</div>
						<button
							onClick={removeAttachment}
							type="button"
							className="ComposerAttaches__remove"
						>
							<Icon12Cancel />
						</button>
					</div>
				</li>
			);
		}
		const mapExtension = (ext: string) => {
			switch (ext) {
				case '.pptx':
					return 'ppt';
				case '.xlsx':
					return 'xls';
				case '.docx':
					return 'doc';
				default:
					return ext.replace('.', '');
			}
		};

		const ext = mapExtension(attachment.extension);

		return (
			<li
				key={attachment.id}
				className="ComposerDraggableAttach ComposerAttaches__item"
				data-item-type="docs"
				data-item-index="0"
			>
				<div>
					{renderFileCard(`ComposerAttachCardIcon--${ext}`, ext.toUpperCase())}
					<button
						onClick={removeAttachment}
						type="button"
						className="ComposerAttaches__remove"
					>
						<Icon12Cancel />
					</button>
				</div>
			</li>
		);
	};

	return (
		<>
			<div className="ConvoMain__composerWrapper">
				<div className="ConvoMain__composer">
					<div className="ConvoMain__composerContent ConvoComposer">
						<Show when={replyTo}>
							<div className="ConvoComposer__reply ComposerOverMessage ComposerOverMessage--highlighted">
								<div className="ComposerOverMessage__wrapper">
									<div className="ComposerOverMessage__actions" />
									<div className="ComposerOverMessage__separator" />
									<div className="ComposerOverMessage__title">
										<span className="ComposerOverMessage__name">
											{replyTo?.sender.displayName}
										</span>
									</div>
									<div className="ComposerOverMessage__content">
										<span className="MessagePreview">{replyTo?.text}</span>
									</div>
									<button
										type="button"
										className="Composer__button ComposerOverMessage__close"
										onClick={() => setReplyTo(undefined)}
									>
										<Icon20Cancel />
									</button>
								</div>
							</div>
						</Show>
						<Show when={attachments.length > 0}>
							<div className="ComposerAttaches ConvoComposer__attaches">
								<div className="HorizontalScroll HorizontalScroll--primary">
									<div className="HorizontalScroll__leftBorder" />
									<div className="HorizontalScroll__rightBorder" />
									<div className="HorizontalScroll__wrapper">
										<div className="HorizontalScroll__borderTrigger HorizontalScroll__borderTrigger--left" />
										<div className="HorizontalScroll__content">
											<ul className="ComposerAttaches__list">
												{attachments.map(renderAttachment)}
											</ul>
										</div>
										<div className="HorizontalScroll__borderTrigger HorizontalScroll__borderTrigger--right" />
									</div>
								</div>
							</div>
						</Show>

						<div className="ConvoComposer__inputPanel">
							<Tooltip title="Загрузить файл" appearance="black">
								<div className="flex h-[44px] items-center">
									<Button
										type="button"
										view="flat-secondary"
										size="l"
										pin="round-round"
									>
										<Button.Icon>
											{/* <Icon24AddCircleOutline /> */}
											<UploadPreviewAttachmentButton
												vertical
												onUpload={(newAttachments) =>
													setAttachments([...attachments, ...newAttachments])
												}
											/>
										</Button.Icon>
									</Button>
								</div>
							</Tooltip>
							{/*<div*/}
							{/*	role="presentation"*/}
							{/*	className="ComposerInput ConvoComposer__inputWrapper"*/}
							{/*>*/}
							{/*	<span*/}
							{/*		aria-hidden="true"*/}
							{/*		className="ComposerInput__placeholder ConvoComposer__inputPlaceholder"*/}
							{/*	>*/}
							{/*		Напишите сообщение...*/}
							{/*	</span>*/}
							{/*	<div role="presentation">*/}
							{/*		<span*/}
							{/*			contentEditable*/}
							{/*			className="ComposerInput__input ConvoComposer__input ComposerInput__input--fixed"*/}
							{/*			inputMode="text"*/}
							{/*			translate="no"*/}
							{/*			aria-multiline="true"*/}
							{/*			aria-label="Напишите сообщение..."*/}
							{/*		/>*/}
							{/*	</div>*/}
							{/*</div>*/}

							<div
								role="presentation"
								className="ComposerInput ConvoComposer__inputWrapper"
							>
								<TextArea
									view="clear"
									className="ComposerInput__input ConvoComposer__input ComposerInput__input--fixed my-[6px]!"
									placeholder="Напишите сообщение..."
									aria-multiline="true"
									onUpdate={setValue}
									value={value}
									onKeyDown={(e) => {
										if (e.key === 'Enter' && !e.shiftKey) {
											e.preventDefault();
											send();
										}
									}}
								/>
							</div>
							<Tooltip title="Отправить сообщение" appearance="black">
								<div className="flex h-[44px] items-center">
									<Button
										view="flat-secondary"
										size="l"
										pin="round-round"
										onClick={send}
									>
										<Button.Icon>
											<Icon24Send />
										</Button.Icon>
									</Button>
								</div>
							</Tooltip>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export function useUpdateLastRead(
	peerId: number,
	lastReadAt: string,
	message: MessageEntity,
	isUnread: boolean,
) {
	const socket = usePeerSocket();
	const lastMessageRef = useRef<HTMLDivElement | null>(null);
	const { ref, inViewport } = useInViewport();
	const hasBeenRead = useRef(false);

	const updateLastRead = throttle(() => {
		if (inViewport) {
			socket?.emit('updateLastRead', {
				peerId,
				lastReadAt: new Date(
					new Date(message.createdAt).getTime() + 1000,
				).toISOString(),
			});
		}
	}, 3000);

	useEffect(() => {
		if (inViewport && !hasBeenRead.current && isUnread) {
			updateLastRead();
			hasBeenRead.current = true;
		}
	}, [inViewport, updateLastRead, isUnread]);

	useEffect(() => {
		const element = document.getElementById(`message-${message.id}`);
		if (element instanceof HTMLDivElement) {
			lastMessageRef.current = element;
		} else {
			lastMessageRef.current = null;
		}
	}, [message]);

	return { ref };
}
function ChatHistory({
	messages,
	peerId,
	setReplyTo,
}: {
	messages: MessageEntity[];
	peerId: number;
	setReplyTo: (replyTo: MessageEntity | undefined) => void;
}) {
	const currentLastReadAt = useStore((store) => store.currentLastReadAt);

	const user = useUser();
	// TODO

	const messageGroups = useMemo(() => {
		return messages.length > 0 ? groupMessages(user.id, messages) : [];
	}, [messages, user.id]);
	const allMessages: MessageEntity[] = [];
	for (const dateGroup of messageGroups) {
		for (const senderGroup of dateGroup.senderGroups) {
			allMessages.push(...senderGroup.messages);
		}
	}

	const firstUnreadMessage = allMessages.find(
		(message) =>
			!currentLastReadAt || new Date(message.createdAt) > currentLastReadAt,
	);

	const isFirstLoad = useRef(true);
	const messagesEndRef = useRef<HTMLDivElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);

	// biome-ignore lint: reason
	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({
			behavior: isFirstLoad.current ? 'auto' : 'smooth',
		});
		if (!isFirstLoad.current) {
			isFirstLoad.current = false;
		}
	}, [messages.length]);

	return (
		<div className="ConvoMain__history">
			<div className="ConvoHistory">
				<div
					ref={containerRef}
					className="ConvoHistory__wrapper size-full relative overflow-hidden"
				>
					<div className="size-full max-w-inherit max-h-inherit overflow-y-auto overflow-x-hidden">
						<div className="ConvoHistory__scrollbar-content h-min w-full">
							<div className="ConvoHistory__contentHeader" />
							<div className="ConvoHistory__content">
								<div aria-label="Сообщения" className="ConvoHistory__flow">
									{messageGroups.map((dateGroup) => (
										<DateStack
											key={dateGroup.datetime}
											date={dateGroup.datetime}
										>
											{dateGroup.senderGroups.map((senderGroup) => (
												<MessageStack
													key={senderGroup.messages[0].id}
													isOut={senderGroup.isOut}
													sender={senderGroup.sender}
													messages={senderGroup.messages}
													peerId={peerId}
													setReplyTo={setReplyTo}
													firstUnreadMessage={firstUnreadMessage}
												/>
											))}
										</DateStack>
									))}
									<div ref={messagesEndRef} />
								</div>
							</div>
							<div />
							<div className="ConvoHistory__contentFooter" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function DateStack({
	date,
	children,
}: { date: number | Date; children: ReactNode }) {
	const formattedDate = formatHumanDate(date);

	return (
		<div className="ConvoHistory__dateStack" role="presentation">
			<div role="presentation" className="StickyDateSeparator">
				<div
					aria-orientation="horizontal"
					aria-label={formattedDate}
					className="DateSeparator DateSeparator--active DateSeparator--visible"
				>
					{formattedDate}
				</div>
			</div>
			{children}
		</div>
	);
}

function MessageStack({
	isOut,
	messages,
	sender,
	peerId,
	setReplyTo,
	firstUnreadMessage,
}: {
	isOut?: boolean;
	sender: SenderGroup['sender'];
	messages: MessageEntity[];
	peerId: number;
	setReplyTo: (replyTo: MessageEntity | undefined) => void;
	firstUnreadMessage?: MessageEntity;
}) {
	const currentPeerType = useStore((store) => store.currentPeerType);
	return (
		<>
			<section
				aria-setsize={-1}
				className={cn(
					'ConvoStack ConvoStack--withoutBubbles ConvoHistory__flowStack',
					{
						'ConvoStack--out': isOut,
					},
				)}
			>
				<div className="ConvoStack__content" role="presentation">
					{messages.map((message, index) => (
						<Fragment key={message.id}>
							{message.id === firstUnreadMessage?.id &&
								currentPeerType !== PeerType.Self && (
									<div
										aria-label="Новые сообщения"
										className="ConvoHistory__unreadSeparator ConvoHistory__unreadSeparator--themed"
									>
										Новые сообщения
									</div>
								)}
							<div className="VirtualScrollItem" role="presentation">
								<Message
									sender={index === 0 ? sender : undefined}
									text={message.text}
									date={new Date(message.createdAt)}
									id={message.id}
									peerId={peerId}
									message={message}
									setReplyTo={setReplyTo}
								/>
							</div>
						</Fragment>
					))}
				</div>
			</section>
		</>
	);
}
interface AttachmentProps {
	src: string;
	width?: number;
	height?: number;
}

const Attachment: React.FC<AttachmentProps> = ({
	src,
	width = 360,
	height = 360,
}) => {
	return (
		<div
			className="AttachesGrid AttachesGrid--radiusTop AttachesGrid--radiusBottom AttachesGrid--withBorder"
			style={
				{
					maxWidth: 'max-content',
					'--photoAttachGap': '2px',
				} as React.CSSProperties
			}
		>
			<a className="AttachPhotos__link" href={src} data-fancybox="gallery">
				<div className="PhotoItem" style={{ width, height }}>
					<div className="PhotoItem__blur PhotoItem__nothumbhash" />
					<img
						className="PhotoItem__img PhotoItem__img--loaded"
						src={src}
						alt="Attachment"
						style={{ width, height }}
					/>
				</div>
			</a>
		</div>
	);
};
function Message({
	id,
	sender,
	text,
	date,
	peerId,
	message,
	setReplyTo,
}: {
	id: number;
	text: string;
	sender?: MessageEntity['sender'];
	date: Date;
	peerId: number;
	message: MessageEntity;
	setReplyTo: (replyTo: MessageEntity | undefined) => void;
}) {
	const currentLastReadAt = useStore((store) => store.currentLastReadAt);
	const isUnread =
		!currentLastReadAt || new Date(message.createdAt) > currentLastReadAt;
	const { ref } = useUpdateLastRead(
		peerId,
		currentLastReadAt ? new Date(currentLastReadAt).toISOString() : '',
		message,
		isUnread,
	);
	return (
		<article
			ref={ref}
			aria-roledescription="Сообщение"
			tabIndex={-1}
			className="ConvoHistory__messageBlock ConvoHistory__messageBlock--withoutBubbles ConvoHistory__messageBlockCanBeSelected--withoutBubbles"
		>
			<div className="ConvoHistory__messageWrapper ConvoHistory__messageWrapper--withoutBubbles">
				<div className="ConvoMessageWithoutBubble">
					<div className="Attachments ConvoMessage__mediaAttachments">
						{message.attachments
							.filter((attachment) => attachment.object.hasThumbnail)
							.map((attachment) => {
								return (
									<Attachment
										key={attachment.id}
										src={getStorageObjectViewUrl(
											`thumbnails/${attachment.object.id}`,
										)}
									/>
								);
							})}
					</div>
					<div className="Attachments ConvoMessage__attachments">
						{message.attachments
							.filter((attachment) => !attachment.object.hasThumbnail)
							.map((attachment) => {
								return (
									<button
										key={attachment.id}
										type="button"
										onClick={() =>
											saveFile(
												getStorageObjectViewUrl(attachment.object.id),
												attachment.title,
											)
										}
									>
										<div className="AttachDoc">
											<div className="AttachmentCell AttachmentCell--clickable">
												<div className="AttachmentCell__imageBlockContainer AttachmentCell__imageBlockContainer--inOutBubble AttachmentCell__imageBlockContainer--square">
													<div className="AttachmentCell__imageBlockBackground" />
													<div className="AttachmentCell__imageBlock">
														{attachment.object.extension.includes('xls') ? (
															<Icon24DocumentListOutline />
														) : (
															<Icon24DocumentTextOutline />
														)}
													</div>
												</div>
												<div className="AttachmentCell__infoBlockContainer text-start!">
													<div className="AttachmentCell__infoBlock">
														<h4 className="AttachmentCell__headline vkuiHeadline__sizeYNone vkuiHeadline__level1 vkuiTypography__host vkuiTypography__normalize vkuiTypography__weight3 vkuiTypography__accent vkuiRootComponent__host">
															{attachment.title}
														</h4>
														<span className="AttachmentCell__footnote AttachmentCell__footnote--inOutBubble vkuiFootnote__sizeYNone vkuiFootnote__host vkuiTypography__host vkuiTypography__normalize vkuiRootComponent__host">
															{formatFileSize(
																BigInt(attachment.object.size),
																true,
																2,
															)}
														</span>
													</div>
												</div>
											</div>
										</div>
									</button>
								);
							})}
					</div>
					{sender && (
						<Link
							className="ConvoMessageWithoutBubble__avatar"
							href={routes.user(sender.id)}
						>
							<AppAvatar
								size={36}
								src={sender.avatarId ? `/view/${sender.avatarId}` : undefined}
								entityName={sender.displayName}
								entityId={sender.id}
							/>
						</Link>
					)}
					<div className="ConvoMessageWithoutBubble__wrapper">
						<div className="ConvoMessageWithoutBubble__content">
							<Show when={message.replyTo}>
								<div className="Reply ConvoMessage__reply Reply--clickable Reply--isOut">
									<div className="Reply__main">
										<div className="Reply__author">
											{message.replyTo?.sender.displayName}
										</div>
										<div className="Reply__content">
											<span className="MessagePreview">
												{message.replyTo?.text}
											</span>
										</div>
									</div>
								</div>
							</Show>
							{sender && (
								<div className="ConvoMessageHeader">
									<div className="ConvoMessageHeader__sentFromInfo">
										<Link
											className="ConvoMessageHeader__authorLink"
											href={routes.user(sender.id)}
										>
											<div className="PeerTitle">
												<div className="PeerTitle__title">
													{sender.displayName}
												</div>
											</div>
										</Link>
									</div>
								</div>
							)}
							<span className="ConvoMessageWithoutBubble__text">
								<span className="MessageText">{text}</span>
							</span>
						</div>
						<div className="ConvoMessageInfoWithoutBubbles">
							<span className="ConvoMessageInfoWithoutBubbles__date">
								{formatTime(date)}
							</span>
						</div>
					</div>
					<div className="DropdownReforged MessageActionsDropdown ConvoMessage__actions ConvoMessage__actions--withoutBubbles MessageActionsDropdown--closed">
						<div className="DropdownReforged__trigger">
							<div className="MessageActionsButtonContainer">
								<div className="MessageActionsButtonWrapper">
									<MessageReplyButton onClick={() => setReplyTo(message)} />
									<MessageDropdown
										messageId={id}
										peerId={peerId}
										senderId={message.sender.id}
									/>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</article>
	);
}

function MessageReplyButton({ onClick }: { onClick: () => void }) {
	return (
		<button
			onClick={onClick}
			type="button"
			className="MessageActionsButton"
			aria-label="Ответить"
		>
			<Icon16Reply />
		</button>
	);
}

function MessageDropdown({
	messageId,
	peerId,
	senderId,
}: {
	messageId: number;
	peerId: number;
	senderId?: number;
}) {
	const user = useUser();
	const socket = usePeerSocket();
	function handleDelete() {
		if (socket) {
			socket.emit('deleteMessage', {
				messageId,
				peerId,
			});
		}
	}
	return (
		<DropdownMenu
			popupProps={{ placement: 'right' }}
			items={[
				{
					text: 'Удалить',
					action: () => handleDelete(),
					theme: 'danger' as const,
					iconStart: <Icon data={TrashBin} size={16} className="mr-1.5" />,
					hidden: senderId !== user.id,
				},
			]}
			renderSwitcher={(props) => (
				<button
					type="button"
					aria-label="Действия с&nbsp;сообщением"
					className="MessageActionsButton flex items-center"
					{...props}
				>
					<Icon16MoreHorizontal />
				</button>
			)}
		/>
	);
}

function SelfAvatar({ size }: { size?: number }) {
	return (
		<Avatar size={size || 48} gradientColor={2}>
			<Icon20BookmarkOutline />
		</Avatar>
	);
}
function AppAvatar({
	entityId,
	entityName,
	src,
	...props
}: AvatarProps & {
	entityId: number;
	entityName: string;
}) {
	return (
		<Avatar
			{...props}
			src={src}
			alt={entityName}
			gradientColor={((entityId % 6) + 1) as 1 | 2 | 3 | 4 | 5 | 6}
			initials={src ? undefined : getInitials(entityName)}
		/>
	);
}

function formatTime(datetime: number | Date) {
	const date = typeof datetime === 'number' ? new Date(datetime) : datetime;

	return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function getInitials(name: string) {
	if (!name) return '';

	return name
		.split(' ')
		.map((word) => word[0]?.toUpperCase())
		.join('');
}

type SenderGroup = {
	isOut: boolean;
	sender: MessageEntity['sender'];
	messages: MessageEntity[];
};

type MessageDateGroup = {
	datetime: number;
	senderGroups: SenderGroup[];
};

function groupMessages(currentUserId: number, messages: MessageEntity[]) {
	if (messages.length === 0) {
		return [];
	}

	const dateGroupsMap = new Map<number, MessageDateGroup>();

	for (const message of messages) {
		const dateKey = getDayStartAt(message.createdAt).getTime();

		if (!dateGroupsMap.has(dateKey)) {
			dateGroupsMap.set(dateKey, {
				datetime: dateKey,
				senderGroups: [],
			});
		}

		const dateGroup = dateGroupsMap.get(dateKey) as MessageDateGroup;
		const lastSenderGroup =
			dateGroup.senderGroups[dateGroup.senderGroups.length - 1];

		if (!lastSenderGroup || lastSenderGroup.sender.id !== message.sender.id) {
			dateGroup.senderGroups.push({
				isOut: message.sender.id === currentUserId,
				sender: message.sender,
				messages: [message],
			});
		} else {
			lastSenderGroup.messages.push(message);
		}
	}

	return Array.from(dateGroupsMap.values());
}

function getDayStart(datetime: number | Date) {
	const date = new Date(datetime);
	date.setHours(0, 0, 0, 0);
	return date;
}

function getDayStartAt(datetime: number | Date) {
	return getDayStart(datetime);
}

type OrderDirection = 'asc' | 'desc';

// biome-ignore lint: reason
type OrderCallback<T> = (_member: T) => any;

function orderBy<T>(
	collection: T[],
	orderRule: keyof T | OrderCallback<T> | (keyof T | OrderCallback<T>)[],
	mode: OrderDirection | [OrderDirection, OrderDirection] = 'asc',
): T[] {
	function compareValues(
		a: T,
		b: T,
		currentOrderRule: keyof T | OrderCallback<T>,
		isAsc: boolean,
	) {
		const aValue =
			(typeof currentOrderRule === 'function'
				? currentOrderRule(a)
				: a[currentOrderRule]) || 0;
		const bValue =
			(typeof currentOrderRule === 'function'
				? currentOrderRule(b)
				: b[currentOrderRule]) || 0;

		return isAsc ? aValue - bValue : bValue - aValue;
	}

	if (Array.isArray(orderRule)) {
		const [mode1, mode2] = Array.isArray(mode) ? mode : [mode, mode];
		const [orderRule1, orderRule2] = orderRule;
		const isAsc1 = mode1 === 'asc';
		const isAsc2 = mode2 === 'asc';

		return collection.sort((a, b) => {
			return (
				compareValues(a, b, orderRule1, isAsc1) ||
				compareValues(a, b, orderRule2, isAsc2)
			);
		});
	}

	const isAsc = mode === 'asc';
	return collection.sort((a, b) => {
		return compareValues(a, b, orderRule, isAsc);
	});
}

function toIsoString(date: Date) {
	return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function formatHumanDate(
	datetime: number | Date,
	isShort = false,
	noWeekdays = false,
	isUpperFirst?: boolean,
) {
	const date = typeof datetime === 'number' ? new Date(datetime) : datetime;

	const today = new Date(getDayStart(new Date()));

	if (!noWeekdays) {
		if (toIsoString(date) === toIsoString(today)) {
			return (isUpperFirst || !isShort ? upperFirst : lowerFirst)('Сегодня');
		}

		const yesterday = new Date(today);
		yesterday.setDate(today.getDate() - 1);
		if (toIsoString(date) === toIsoString(yesterday)) {
			return (isUpperFirst || !isShort ? upperFirst : lowerFirst)('Вчера');
		}

		const weekAgo = new Date(today);
		const weekAhead = new Date(today);
		weekAgo.setDate(today.getDate() - 7);
		weekAhead.setDate(today.getDate() + 7);
		if (date >= weekAgo && date <= weekAhead) {
			const weekDayString = formatWeekday(date.getDay(), isShort);
			return (isUpperFirst || !isShort ? upperFirst : lowerFirst)(
				weekDayString,
			);
		}
	}

	const noYear = date.getFullYear() === today.getFullYear();
	const formattedDate = formatDateToString(
		date,
		'ru',
		noYear,
		isShort ? 'short' : 'long',
	);

	return (isUpperFirst || !isShort ? upperFirst : lowerFirst)(formattedDate);
}

function lowerFirst(str: string) {
	return `${str[0].toLowerCase()}${str.slice(1)}`;
}

function upperFirst(str: string) {
	return `${str[0].toUpperCase()}${str.slice(1)}`;
}

function formatDateToString(
	datetime: Date | number,
	locale = 'ru-RU',
	noYear = false,
	monthFormat: 'short' | 'long' | 'numeric' = 'short',
	noDay = false,
) {
	const date = typeof datetime === 'number' ? new Date(datetime) : datetime;
	const dayStartAt = getDayStartAt(date);

	return formatDayToStringWithCache(
		dayStartAt,
		locale,
		noYear,
		monthFormat,
		noDay,
	);
}

const formatDayToStringWithCache = (
	dayStartAt: number | Date,
	locale: string,
	noYear?: boolean,
	monthFormat: 'short' | 'long' | 'numeric' = 'short',
	noDay?: boolean,
) => {
	return new Date(dayStartAt).toLocaleString(locale, {
		year: noYear ? undefined : 'numeric',
		month: monthFormat,
		day: noDay ? undefined : 'numeric',
	});
};

const WEEKDAYS_FULL = [
	'Воскресенье',
	'Понедельник',
	'Вторник',
	'Среда',
	'Четверг',
	'Пятница',
	'Суббота',
];
const WEEKDAYS_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

function formatWeekday(day: number, isShort = false) {
	return isShort ? WEEKDAYS_SHORT[day] : WEEKDAYS_FULL[day];
}

// implement zustand store for this app

type State = {
	leftView: 'peers' | 'create-chat';
	currentPeerId: null | number;
	currentPeerType: null | PeerType;
	currentLastReadAt: null | Date;
};

type Actions = {
	setCurrentPeerId: (peerId: State['currentPeerId']) => void;
	setCurrentPeerType: (peerType: State['currentPeerType']) => void;
	setCurrentLastReadAt: (lastReadAt: State['currentLastReadAt']) => void;
	setLeftView: (leftView: State['leftView']) => void;
};

const useStore = create<State & Actions>((set) => ({
	currentPeerId: null,
	currentPeerType: null,
	currentLastReadAt: null,
	leftView: 'peers',
	setCurrentPeerId: (currentPeerId) => set({ currentPeerId }),
	setCurrentPeerType: (currentPeerType) => set({ currentPeerType }),
	setCurrentLastReadAt: (lastReadAt) =>
		set({ currentLastReadAt: lastReadAt ? new Date(lastReadAt) : null }),
	setLeftView: (leftView) => set({ leftView }),
}));

function usePeerSocket() {
	const [socket, setSocket] = useState<Socket | null>(null);

	useEffect(() => {
		const socketIo = io(`${process.env.NEXT_PUBLIC_WS_URL as string}/peers`, {
			withCredentials: true,
		});

		setSocket(socketIo);

		return () => {
			socketIo.disconnect();
		};
	}, []);

	return socket;
}

export const useSetCurrentPeerId = () => {
	return useStore((store) => store.setCurrentPeerId);
};
export const useSetCurrentPeerType = () => {
	return useStore((store) => store.setCurrentPeerType);
};
