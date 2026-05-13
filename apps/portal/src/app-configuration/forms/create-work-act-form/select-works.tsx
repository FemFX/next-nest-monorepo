import { ActionTooltip, Button, Divider, Text } from '@gravity-ui/uikit';
import { TextInput as BaseTextInput } from '@gravity-ui/uikit';
import { For, Show } from '@manage-easy/gravity-ui-extended';
import type { ProjectWorkEntity } from '@manage-easy/sdk/types';
import { ReactNode, memo, useState } from 'react';
import { useCreateWorkActStore } from './store';

export function CreateWorkActSelectWorks() {
	return (
		<div className="relative grid grid-cols-2 gap-[13px] pt-[12px]">
			<WorksViewLeft />
			<div className="absolute bottom-0 left-[calc(50%-0.5px)] top-0">
				<Divider orientation="vertical" className="h-full" />
			</div>
			<WorksViewRight />
		</div>
	);
}

function WorksViewLeft() {
	return (
		<div className="flex flex-col gap-2">
			<RemainingWorks />
			<Divider />
			<div className="flex items-center justify-between">
				<RemainingCount />
				<SelectAll />
			</div>
		</div>
	);
}

function RemainingWorks() {
	const remainingWorks = useCreateWorkActStore((state) => state.remainingWorks);

	return (
		<WorkList
			works={remainingWorks}
			renderWork={(work) => <RemainingWork key={work.id} work={work} />}
		/>
	);
}

function useSomeWorkSelected(workId: number) {
	const selectedWorks = useCreateWorkActStore((state) => state.selectedWorks);
	return selectedWorks.some((e) => e.workId === workId);
}

const RemainingWork = memo(({ work }: { work: ProjectWorkEntity }) => {
	const select = useCreateWorkActStore((state) => state.select);
	const isSomeWorkSelected = useSomeWorkSelected(work.workId);

	if (isSomeWorkSelected) {
		return (
			<ActionTooltip
				openDelay={0}
				title="В заказе есть потребность такого же типа"
				description="Хотите добавить этот тоже?"
			>
				<Button
					view="outlined-action"
					onClick={() => select(work)}
					className="justify-start! text-left! order-[-1]"
					width="max"
				>
					{work.title} ({work.actualVolume} {work.unitMeasure?.alias})
				</Button>
			</ActionTooltip>
		);
	}

	return (
		<Button
			view="flat"
			onClick={() => select(work)}
			className="justify-start! text-left!"
			width="max"
			title={work.title}
		>
			{work.title} ({work.actualVolume} {work.unitMeasure?.alias})
		</Button>
	);
});

function RemainingCount() {
	const remainingWorks = useCreateWorkActStore((state) => state.remainingWorks);
	return <Text className="font-bold!">Осталось: {remainingWorks.length}</Text>;
}

function SelectAll() {
	const remainingWorks = useCreateWorkActStore((state) => state.remainingWorks);
	const selectAll = useCreateWorkActStore((state) => state.selectAll);

	return (
		<Button
			size="m"
			view="flat"
			onClick={selectAll}
			disabled={remainingWorks.length === 0}
		>
			Выбрать все
		</Button>
	);
}

function WorksViewRight() {
	return (
		<div className="flex flex-col gap-2">
			<SelectedWorks />
			<Divider />
			<div className="flex items-center justify-between">
				<SelectedCount />
				<DeselectAll />
			</div>
		</div>
	);
}

function SelectedWorks() {
	const selectedWorks = useCreateWorkActStore((state) => state.selectedWorks);

	return (
		<WorkList
			works={selectedWorks}
			renderWork={(work) => <SelectedWork key={work.id} work={work} />}
		/>
	);
}

function EmptyWorks() {
	return (
		<div className="flex h-[28px] items-center px-[12px]">
			<Text color="secondary">Ничего не найдено</Text>
		</div>
	);
}

const SelectedWork = memo(({ work }: { work: ProjectWorkEntity }) => {
	const deselect = useCreateWorkActStore((state) => state.deselect);

	return (
		<Button
			view="flat"
			onClick={() => deselect(work)}
			className="justify-start! text-left!"
			width="max"
			title={work.title}
		>
			{work.title} ({work.actualVolume} {work.unitMeasure?.alias})
		</Button>
	);
});

function SelectedCount() {
	const selectedWorks = useCreateWorkActStore((state) => state.selectedWorks);

	return <Text className="font-bold!">Выбрано: {selectedWorks.length}</Text>;
}

function DeselectAll() {
	const selectedWorks = useCreateWorkActStore((state) => state.selectedWorks);
	const deselectAll = useCreateWorkActStore((state) => state.deselectAll);

	return (
		<Button
			size="m"
			view="flat"
			onClick={deselectAll}
			disabled={selectedWorks.length === 0}
		>
			Убрать все
		</Button>
	);
}

function WorkList({
	works,
	renderWork,
}: {
	works: ProjectWorkEntity[];
	renderWork: (work: ProjectWorkEntity) => ReactNode;
}) {
	const [query, setQuery] = useState('');
	const filteredWorks = works
		.filter((r) => r.title.toLowerCase().includes(query.toLowerCase()))
		.toSorted((a, b) => a.title.localeCompare(b.title));

	return (
		<>
			<BaseTextInput
				placeholder="Поиск..."
				size="m"
				value={query}
				onUpdate={setQuery}
				hasClear
			/>
			<div className="flex h-[300px] flex-col gap-1 overflow-y-scroll">
				<Show when={filteredWorks.length === 0}>
					<EmptyWorks />
				</Show>
				<For each={filteredWorks}>{renderWork}</For>
			</div>
		</>
	);
}
