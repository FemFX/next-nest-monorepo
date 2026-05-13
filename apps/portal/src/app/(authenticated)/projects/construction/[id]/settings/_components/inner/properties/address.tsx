import { ClipboardButton, Link } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import type { ProjectEntity } from '@manage-easy/sdk/types';

export function ProjectAddressProperty({
	project,
}: {
	project: Pick<
		ProjectEntity,
		'address' | 'latitude' | 'longitude' | 'distanceFromMKAD'
	>;
}) {
	if (!project.address) {
		return EmptyColumnSymbol;
	}

	return (
		<div className="flex items-center">
			<div className="mr-1.5">
				<ClipboardButton size="s" text={project.address} />
			</div>
			{typeof project.latitude !== 'undefined' &&
			typeof project.longitude !== 'undefined' ? (
				<Link
					href={`https://yandex.ru/maps/?text=${project.latitude},${project.longitude}`}
					target="_blank"
				>
					{project.address}, ({project.distanceFromMKAD} км до МКАД)
				</Link>
			) : (
				<div>
					{project.address}, ({project.distanceFromMKAD} км до МКАД)
				</div>
			)}
		</div>
	);
}
