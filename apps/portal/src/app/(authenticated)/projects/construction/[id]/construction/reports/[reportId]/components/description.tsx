'use client';

import { Suspense, useState } from 'react';

import { Button, Divider, Text } from '@gravity-ui/uikit';

import { useUpdateProjectReport } from '@manage-easy/sdk/hooks/projectReports';
import { SingleWidget } from '@manage-easy/ui';
import dynamic from 'next/dynamic';

const MarkdownEditor = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownEditor),
);
const MarkdownPreview = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownPreview),
);

export function ProjectReportDescriptionsWidget({
	reportId,
	description,
	className,
}: {
	reportId: number;
	description: string;
	className?: string;
}) {
	return (
		<SingleWidget title="Описание" className={className}>
			<div className="px-[20px] py-[16px]">
				<ProjectReportDescriptionWidgetInner
					reportId={reportId}
					description={description}
				/>
			</div>
		</SingleWidget>
	);
}

export function ProjectReportDescriptionWidgetInner({
	description,
	reportId,
}: {
	description: string;
	reportId: number;
}) {
	const [value, setValue] = useState<string>(description ?? '');
	const [isEditing, setIsEditing] = useState(false);

	const { mutateAsync: updateProjectReport, isPending } =
		useUpdateProjectReport();

	if (isEditing) {
		return (
			<form
				onSubmit={async (e) => {
					e.preventDefault();
					await updateProjectReport({
						id: reportId,
						data: { description: value },
					}).then(() => {
						setIsEditing(false);
					});
				}}
				onReset={(e) => {
					e.preventDefault();
					setValue(description ?? '');
					setIsEditing(false);
				}}
			>
				<Suspense>
					<MarkdownEditor
						defaultValue={description ?? ''}
						onChange={setValue}
					/>
				</Suspense>
				<div className="flex flex-col gap-4">
					<Divider />
					<div className="flex items-center gap-4">
						<Button view="flat" type="reset" loading={isPending}>
							Отменить
						</Button>
						<Button view="action" type="submit" loading={isPending}>
							Сохранить
						</Button>
					</div>
					<Divider />
				</div>
			</form>
		);
	}

	if (!description) {
		return (
			<div
				onClick={() => setIsEditing(true)}
				onKeyDown={() => setIsEditing(true)}
				className="duration-[0.3s] ease-[ease] h-full cursor-pointer rounded-lg px-1 transition-[background] hover:bg-[var(--g-color-base-generic)]"
			>
				<Text variant="body-2" color="secondary">
					Добавьте описание отчета
				</Text>
			</div>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<div
			onClick={() => setIsEditing(true)}
			className="duration-[0.3s] ease-[ease] cursor-pointer rounded-lg px-1 transition-[background] hover:bg-[var(--g-color-base-generic)]"
		>
			<Suspense>
				<MarkdownPreview value={description ?? ''} />
			</Suspense>
		</div>
	);
}
