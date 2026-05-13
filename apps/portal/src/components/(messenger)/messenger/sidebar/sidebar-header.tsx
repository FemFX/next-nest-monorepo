import { ArrowLeft, Magnifier } from '@gravity-ui/icons';
import { Button, Icon, TextInput } from '@gravity-ui/uikit';

import { SidebarView } from '../types';
import { SidebarHeaderBurger } from './sidebar-header-burger';

export function SidebarHeader({
	view,
	onClickBack,
	query,
	setQuery,
	openSavedMessages,
	openSettings,
	openContacts,
}: {
	view: SidebarView;
	onClickBack: () => void;
	query: string;
	setQuery: (_value: string) => void;
	openSavedMessages: () => void;
	openContacts: () => void;
	openSettings: () => void;
}) {
	return (
		<div className="flex h-14 shrink-0 items-center bg-white px-[0.8125rem] pb-2 pt-1.5">
			{view === SidebarView.ChatList ? (
				<SidebarHeaderBurger
					openContacts={openContacts}
					openSavedMessages={openSavedMessages}
					openSettings={openSettings}
				/>
			) : (
				<Button view="flat" size="l" onClick={onClickBack}>
					<Icon size={18} data={ArrowLeft} />
				</Button>
			)}
			<TextInput
				value={query}
				onUpdate={setQuery}
				size="l"
				placeholder="Поиск"
				className="mx-[.8125rem] max-w-[calc(100%-3.25rem)]"
				startContent={
					<Icon
						data={Magnifier}
						className="mx-[0.65625rem] !text-[rgba(112,117,121,.5)]"
					/>
				}
			/>
		</div>
	);
}
