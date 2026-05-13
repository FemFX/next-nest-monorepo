'use client';

import type { ReactNode } from 'react';

import { Pencil } from '@gravity-ui/icons';
import { Button, DropdownMenu, Icon } from '@gravity-ui/uikit';

export function ChatListHeader() {
	return (
		<div className="h-[72px] w-full border-b border-black/10 px-[16px]">
			<div className="flex h-[72px] w-full items-center gap-[8px]">
				{/*<TextInput*/}
				{/*  size="l"*/}
				{/*  startContent={*/}
				{/*    <Button size="l" view="flat-secondary">*/}
				{/*      <Icon data={Magnifier} size={16} />*/}
				{/*    </Button>*/}
				{/*  }*/}
				{/*  placeholder="Поиск по сообщениям"*/}
				{/*/>*/}
				{/*<Button size="l" view="outlined">*/}
				{/*  <Icon data={BarsAscendingAlignLeftArrowUp} size={16} />*/}
				{/*</Button>*/}
			</div>
		</div>
	);
}

export function ChatListFooter() {
	return (
		<>
			<DropdownMenu
				switcherWrapperClassName="absolute! right-[20px] bottom-[20px]"
				renderSwitcher={(props) => (
					<Button {...props} view="action" size="xl" pin="circle-circle">
						<Icon data={Pencil} size={24} />
					</Button>
				)}
				popupProps={{
					placement: 'top-end',
				}}
				items={[
					{
						iconStart: <Icon size={16} data={Pencil} />,
						action: () => {},
						text: 'Новый канал',
					},
				]}
			/>
		</>
	);
}

export function ChatList({ children }: { children: ReactNode }) {
	return (
		<div className="relative flex w-[350px] flex-none flex-col border-r border-r-black/10">
			{children}
		</div>
	);
}
