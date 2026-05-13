'use client';

import { useGetAuditTrails } from '@manage-easy/sdk/hooks/auditTrails';
import { AuditableEntity } from '@manage-easy/sdk/types';
import { For } from '@manage-easy/ui';

import { AuditTrailCard } from '@/components/(audit-trails)/audit-trail-card';

export function ArchitecturalProjectAuditLogsPageInner({
	projectId,
}: { projectId: number }) {
	const { data } = useGetAuditTrails({
		entityId: projectId,
		entityType: AuditableEntity.ArchitecturalProject,
	});

	return (
		<For each={data ?? []}>
			{(auditTrail, index) => (
				<AuditTrailCard
					type="architecturalProject"
					key={auditTrail.id}
					isFirst={index === 0}
					isLast={index + 1 === data?.length}
					auditTrail={auditTrail}
					entityType={AuditableEntity.ArchitecturalProject}
				/>
			)}
		</For>
	);
}
