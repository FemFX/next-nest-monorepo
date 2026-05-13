import { Xmark } from '@gravity-ui/icons';
import { Drawer, DrawerItem } from '@gravity-ui/navigation';
import { Button, Icon, Portal } from '@gravity-ui/uikit';
import dynamic from 'next/dynamic';

const MessengerInner = dynamic(
	() =>
		import('../../../../(messenger)/messenger').then((e) => e.MessengerInner),
	{
		ssr: false,
	},
);

export interface ChatDrawerProps {
	isOpen: boolean;
	onClose: () => void;
}

export function ChatDrawer({ isOpen, onClose }: ChatDrawerProps) {
	return (
		<Portal>
			<Drawer onEscape={onClose} onVeilClick={onClose}>
				<DrawerItem
					id="chat-drawer"
					visible={isOpen}
					direction="right"
					className="z-[1000000] w-full sm:max-w-[95vw]"
				>
					<div className="absolute left-[calc(-36px-8px)] top-[8px]">
						<Button
							size="l"
							view="outlined"
							pin="circle-circle"
							className="!bg-white"
							onClick={onClose}
						>
							<Icon data={Xmark} />
						</Button>
					</div>
					{/*<div className="flex h-full overflow-hidden">*/}
					{/*  /!*<div className="flex h-full w-[80px] flex-none flex-col items-center justify-between bg-black/85 pb-[16px] pt-[28px]">*!/*/}
					{/*  /!*  <div className="flex flex-col gap-[16px]">*!/*/}
					{/*  /!*    <div className="flex flex-col items-center gap-[4px]">*!/*/}
					{/*  /!*      <Icon data={Comments} className="!text-white" size={28} />*!/*/}
					{/*  /!*      <Text className="!text-[11px] !font-medium !text-white">*!/*/}
					{/*  /!*        Все чаты*!/*/}
					{/*  /!*      </Text>*!/*/}
					{/*  /!*    </div>*!/*/}
					{/*  /!*    <div className="flex flex-col items-center gap-[4px]">*!/*/}
					{/*  /!*      <Icon data={Person} className="!text-white/50" size={28} />*!/*/}
					{/*  /!*      <Text className="!text-[11px] !font-medium !text-white/50">*!/*/}
					{/*  /!*        Диалоги*!/*/}
					{/*  /!*      </Text>*!/*/}
					{/*  /!*    </div>*!/*/}
					{/*  /!*    <div className="flex flex-col items-center gap-[4px]">*!/*/}
					{/*  /!*      <Icon data={Persons} className="!text-white/50" size={28} />*!/*/}
					{/*  /!*      <Text className="!text-[11px] !font-medium !text-white/50">*!/*/}
					{/*  /!*        Коллеги*!/*/}
					{/*  /!*      </Text>*!/*/}
					{/*  /!*    </div>*!/*/}
					{/*  /!*    <div className="flex flex-col items-center gap-[4px]">*!/*/}
					{/*  /!*      <Icon data={Briefcase} className="!text-white/50" size={28} />*!/*/}
					{/*  /!*      <Text className="!text-[11px] !font-medium !text-white/50">*!/*/}
					{/*  /!*        Заказчики*!/*/}
					{/*  /!*      </Text>*!/*/}
					{/*  /!*    </div>*!/*/}
					{/*  /!*    <div className="flex flex-col items-center gap-[4px]">*!/*/}
					{/*  /!*      <Icon data={Archive} className="!text-white/50" size={28} />*!/*/}
					{/*  /!*      <Text className="!text-[11px] !font-medium !text-white/50">*!/*/}
					{/*  /!*        Архив*!/*/}
					{/*  /!*      </Text>*!/*/}
					{/*  /!*    </div>*!/*/}
					{/*  /!*  </div>*!/*/}
					{/*  /!*  <div>*!/*/}
					{/*  /!*    <Button view="flat-secondary" size="l">*!/*/}
					{/*  /!*      <Icon data={Sliders} className="!text-white/50" size={28} />*!/*/}
					{/*  /!*    </Button>*!/*/}
					{/*  /!*  </div>*!/*/}
					{/*  /!*</div>*!/*/}
					{/*  <ChatList>*/}
					{/*    <ChatListHeader />*/}
					{/*    <Virtuoso*/}
					{/*      data={chats}*/}
					{/*      itemContent={(i, e) => (*/}
					{/*        <ChatListItem*/}
					{/*          key={e.id}*/}
					{/*          {...e}*/}
					{/*          onClick={() => setChat(e)}*/}
					{/*          hasBorder={chats.length !== i + 1}*/}
					{/*          isActive={e.id === chat?.id}*/}
					{/*        />*/}
					{/*      )}*/}
					{/*    />*/}
					{/*    <ChatListFooter />*/}
					{/*  </ChatList>*/}
					{/*  <ChatContainer>*/}
					{/*    {chat && (*/}
					{/*      <Chat*/}
					{/*        id={chat.id}*/}
					{/*        title={chat.title}*/}
					{/*        description={chat.description}*/}
					{/*        onSentMessage={async () => {*/}
					{/*          await refetch();*/}
					{/*        }}*/}
					{/*      />*/}
					{/*    )}*/}
					{/*  </ChatContainer>*/}
					{/*</div>*/}
					{isOpen && <MessengerInner />}
				</DrawerItem>
			</Drawer>
		</Portal>
	);
}
