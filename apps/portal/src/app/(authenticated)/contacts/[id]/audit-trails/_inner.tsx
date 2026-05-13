'use client';

import { History } from '@gravity-ui/illustrations';
import { useGetAuditTrails } from '@manage-easy/sdk/hooks/auditTrails';
import { AuditableEntity } from '@manage-easy/sdk/types';
import { For } from '@manage-easy/ui';

import { AuditTrailCard } from '@/components/(audit-trails)/audit-trail-card';
import { WithEmptyScreen } from '@/components/ui/empty-screen';

export function ContactAuditTrailsTab({ contactId }: { contactId: number }) {
	const { data } = useGetAuditTrails({
		entityId: contactId,
		entityType: AuditableEntity.Contact,
	});

	const auditTrails = data ?? [];

	return (
		<WithEmptyScreen
			cover={<History height={250} />}
			description="Здесь будут отображаться действия"
			title="Пока что здесь ничего нет"
			isEmpty={auditTrails.length === 0}
			borderNone
		>
			<div className="h-full">
				<For each={auditTrails}>
					{(auditTrail, i) => (
						<AuditTrailCard
							type="contact"
							key={auditTrail.id}
							auditTrail={auditTrail}
							entityType={AuditableEntity.Contact}
							isFirst={i === 0}
							isLast={i === auditTrails.length - 1}
						/>
					)}
				</For>
			</div>
		</WithEmptyScreen>
	);
}
