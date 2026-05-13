import { CircleInfo } from '@gravity-ui/icons';
import {
	ActionTooltip,
	TextInput as BaseTextInput,
	Button,
	Divider,
	Icon,
	Text,
} from '@gravity-ui/uikit';
import { For, Show } from '@manage-easy/gravity-ui-extended';
import type { ProjectResourceEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { Fragment, ReactNode, memo, useMemo, useState } from 'react';
import { useCreateSupplyOrderStore } from './store';

export function CreateSupplyOrderSelectResources() {
	return (
		<div className="grid w-[90vw] grid-cols-3">
			<ResourcesViewLeft title="Осталось заказать" />
			<ResourcesViewRight title="Выбранные ресурсы" />
			<div className="flex flex-col">
				<div className="flex items-center px-[12px] py-[16px]">
					<Text variant="subheader-2">Итог (выбрано/всего)</Text>
				</div>
				<Divider />
				<ResourcesViewResult />
			</div>
		</div>
	);
}

function ResourcesViewLeft({ title }: { title: string }) {
	return (
		<div className="flex flex-col border-r border-black/10">
			<RemainingResources title={title} />
			<Divider />
			<div className="flex items-center justify-between px-[12px]">
				<RemainingCount />
				<SelectAll />
			</div>
		</div>
	);
}

function RemainingResources({ title }: { title: string }) {
	const remainingResources = useCreateSupplyOrderStore(
		(state) => state.remainingResources,
	);

	return (
		<ResourceList
			title={title}
			resources={remainingResources}
			renderResource={(resource) => (
				<RemainingResource key={resource.id} resource={resource} />
			)}
		/>
	);
}

function useSomeResourceSelected(resourceId: number) {
	const selectedResources = useCreateSupplyOrderStore(
		(state) => state.selectedResources,
	);
	return selectedResources.some((e) => e.resourceId === resourceId);
}

const RemainingResource = memo(
	({ resource }: { resource: ProjectResourceEntity }) => {
		const select = useCreateSupplyOrderStore((state) => state.select);
		const isSomeResourceSelected = useSomeResourceSelected(resource.resourceId);

		if (isSomeResourceSelected) {
			return (
				<ActionTooltip
					openDelay={0}
					title="В заказе есть ресурс такого же типа"
					description="Хотите добавить этот тоже?"
				>
					<Button
						view="outlined-warning"
						onClick={() => select(resource)}
						className="justify-start! text-left! order-[-1]"
						width="max"
					>
						<Icon data={CircleInfo} />
						{/* {`${resource.title} (${resource.actualVolume} ${resource.unitMeasure?.alias})`} */}
						{resource.title}
					</Button>
				</ActionTooltip>
			);
		}

		return (
			<Button
				view="flat"
				onClick={() => select(resource)}
				className="justify-start! text-left!"
				width="max"
				title={resource.title}
			>
				{/* {resource.title} ({resource.actualVolume} {resource.unitMeasure?.alias}) */}
				{resource.title}
			</Button>
		);
	},
);

function RemainingCount() {
	const remainingResources = useCreateSupplyOrderStore(
		(state) => state.remainingResources,
	);
	return (
		<Text className="font-bold!">Осталось: {remainingResources.length}</Text>
	);
}

function SelectAll() {
	const remainingResources = useCreateSupplyOrderStore(
		(state) => state.remainingResources,
	);
	const selectAll = useCreateSupplyOrderStore((state) => state.selectAll);

	return (
		<Button
			size="m"
			view="flat"
			onClick={selectAll}
			disabled={remainingResources.length === 0}
		>
			Выбрать все
		</Button>
	);
}

function ResourcesViewRight({ title }: { title: string }) {
	return (
		<div className="flex flex-col border-r border-black/10">
			<SelectedResources title={title} />
			<Divider />
			<div className="flex items-center justify-between px-[12px]">
				<SelectedCount />
				<DeselectAll />
			</div>
		</div>
	);
}

function SelectedResources({ title }: { title: string }) {
	const selectedResources = useCreateSupplyOrderStore(
		(state) => state.selectedResources,
	);

	return (
		<ResourceList
			title={title}
			resources={selectedResources}
			renderResource={(resource) => (
				<SelectedResource key={resource.id} resource={resource} />
			)}
		/>
	);
}

function EmptyResources() {
	return (
		<div className="flex h-[28px] items-center px-[12px]">
			<Text color="secondary">Ничего не найдено</Text>
		</div>
	);
}

const SelectedResource = memo(
	({ resource }: { resource: ProjectResourceEntity }) => {
		const deselect = useCreateSupplyOrderStore((state) => state.deselect);

		return (
			<Button
				view="flat"
				onClick={() => deselect(resource)}
				className="justify-start! text-left!"
				width="max"
				title={resource.title}
			>
				{resource.title}
				{/* {resource.title} ({resource.actualVolume} {resource.unitMeasure?.alias}) */}
			</Button>
		);
	},
);

function SelectedCount() {
	const selectedResources = useCreateSupplyOrderStore(
		(state) => state.selectedResources,
	);

	return (
		<Text className="font-bold!">Выбрано: {selectedResources.length}</Text>
	);
}

function DeselectAll() {
	const selectedResources = useCreateSupplyOrderStore(
		(state) => state.selectedResources,
	);
	const deselectAll = useCreateSupplyOrderStore((state) => state.deselectAll);

	return (
		<Button
			size="m"
			view="flat"
			onClick={deselectAll}
			disabled={selectedResources.length === 0}
		>
			Убрать все
		</Button>
	);
}

function ResourceList({
	title,
	resources,
	renderResource,
}: {
	title: string;
	resources: ProjectResourceEntity[];
	renderResource: (resource: ProjectResourceEntity) => ReactNode;
}) {
	const [query, setQuery] = useState('');
	const filteredResources = resources
		.filter((r) => r.title.toLowerCase().includes(query.toLowerCase()))
		.toSorted((a, b) => a.title.localeCompare(b.title));

	return (
		<>
			<div className="flex items-center gap-4 px-[12px] py-[12px]">
				<Text variant="subheader-2" className="text-nowrap">
					{title}
				</Text>
				<BaseTextInput
					placeholder="Поиск..."
					size="m"
					value={query}
					onUpdate={setQuery}
					hasClear
				/>
			</div>
			<Divider />
			<div className="flex h-[300px] flex-col gap-1 overflow-y-scroll pt-[4px]">
				<Show when={filteredResources.length === 0}>
					<EmptyResources />
				</Show>
				<For each={filteredResources}>
					{(resource, i) => (
						<Fragment key={resource.id}>
							{renderResource(resource)}
							<Divider />
						</Fragment>
					)}
				</For>
			</div>
		</>
	);
}

function ResourcesViewResult() {
	const remainingResources = useCreateSupplyOrderStore(
		(state) => state.remainingResources,
	);
	const selectedResources = useCreateSupplyOrderStore(
		(state) => state.selectedResources,
	);

	const groupedResources = useMemo(
		() =>
			Object.values(
				selectedResources.reduce(
					(acc, resource) => {
						if (!acc[resource.resourceId]) {
							acc[resource.resourceId] = { ...resource };
						} else {
							acc[resource.resourceId].actualVolume += resource.actualVolume;
							acc[resource.resourceId].actualAmount += resource.actualAmount;
						}

						return acc;
					},
					{} as Record<number, ProjectResourceEntity>,
				),
			),
		[selectedResources],
	);

	return (
		<>
			<div className="flex h-[300px] flex-col gap-1 overflow-y-scroll pt-[4px]">
				<Show when={groupedResources.length === 0}>
					<div className="flex h-[28px] items-center px-[12px]">
						<Text color="secondary">Ничего не выбрано</Text>
					</div>
				</Show>
				{groupedResources.map((resource, i) => (
					<Fragment key={resource.resourceId}>
						<div
							className="flex h-[28px] items-center justify-between px-[12px]"
							title={resource.title}
						>
							<Text className="font-bold!">
								{i + 1}. {resource.title}:
							</Text>

							<Text className="font-bold! text-nowrap">
								{`${formatPrice(resource.actualAmount)} / ${resource.actualVolume} ${resource.unitMeasure?.alias}`}
							</Text>
						</div>
						<Divider />
					</Fragment>
				))}
			</div>
			<Divider />
			<div className="flex h-[28px] items-center justify-between px-[12px]">
				<Text className="font-bold!">
					{`Итого: ${formatPrice(
						selectedResources.reduce(
							(s, resource) => resource.actualAmount + s,
							0,
						),
					)}`}
				</Text>
			</div>
		</>
	);
}
