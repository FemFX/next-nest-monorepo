import { Messenger } from '@/app/chat/_components/messenger';
import { Xmark } from '@gravity-ui/icons';
import { Drawer, DrawerItem } from '@gravity-ui/navigation';
import { Button, Icon, Portal } from '@gravity-ui/uikit';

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
					<div className="absolute left-[calc(-36px-8px)] top-[8px] hidden sm:block">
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
					<Messenger />
				</DrawerItem>
			</Drawer>
		</Portal>
	);
}
