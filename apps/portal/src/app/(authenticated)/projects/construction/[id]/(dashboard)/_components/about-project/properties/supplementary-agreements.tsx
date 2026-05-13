import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { Label, Text, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { declineWord } from '@manage-easy/decline-word';
import { useGetProjectAgreements } from '@manage-easy/sdk/hooks/projectAgreements';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@manage-easy/ui';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';

export function ProjectSupplementaryAgreementProperty({
	projectId,
}: {
	projectId: number;
}) {
	const { data: agreements } = useGetProjectAgreements(projectId);

	if (!agreements || agreements.length === 0) {
		return EmptyColumnSymbol;
	}

	return (
		<div className="flex flex-col gap-[8px]">
			{agreements
				.filter((agreement) => typeof agreement.signedDate !== 'undefined')
				.map((agreement, i) => (
					<SupplementaryAgreementCard
						key={agreement.id}
						id={agreement.id}
						n={i + 1}
						paid={agreement.isPaid}
						amount={agreement.amountChange}
						date={formatDateDefault(agreement.signedDate)}
						days={agreement.durationChange}
						number={agreement.number}
						text={agreement.documentText}
						projectId={projectId}
					/>
				))}
		</div>
	);
}

function SupplementaryAgreementCard({
	id,
	days,
	amount,
	paid,
	number,
	date,
	text,
	n,
	projectId,
}: {
	id: number;
	days: number;
	amount: number;
	paid?: boolean;
	number: string;
	date: string;
	text: string;
	n: number;
	projectId: number;
}) {
	return (
		<div className="flex items-center gap-[8px]">
			<HoverCard closeDelay={0} openDelay={0}>
				<HoverCardTrigger asChild className="g-link g-link_view_normal">
					<Link href={routes.constructionProjectAgreement(projectId, id)}>
						{n}. ДС {number} от {date}
					</Link>
				</HoverCardTrigger>
				<HoverCardContent
					side="right"
					className="z-1000 flex w-[400px] flex-col gap-2"
				>
					<Text variant="subheader-2">Дополнительное соглашение #{number}</Text>
					<Text>
						<span className="mr-1 font-bold">Дата подписания:</span>
						<span>{date}</span>
					</Text>
					<Text>
						<span className="mr-1 font-bold">Изменение сроков:</span>
						<span>
							{days > 0 ? '+' : ''}
							{days}&nbsp;
							{declineWord(days, {
								base: 'д',
								one: 'ень',
								two: 'ня',
								five: 'ней',
							})}
						</span>
					</Text>
					<Text>
						<span className="mr-1 font-bold">Сумма:</span>
						<span
							className={cn(
								'font-bold',
								paid ? 'text-green-500' : 'text-yellow-500',
							)}
						>
							{amount > 0 ? '+' : ''}
							{formatPrice(amount)} ({paid ? 'оплачено' : 'не оплачен'})
						</span>
					</Text>
					<Text>{text}</Text>
				</HoverCardContent>
			</HoverCard>
			{amount !== 0 && (
				<Tooltip
					content={`Сумма договора ${amount > 0 ? 'увеличена' : 'уменьшена'} на ${formatPrice(Math.abs(amount))}`}
					openDelay={0}
				>
					<Label theme={paid ? 'success' : 'warning'}>
						{amount > 0 ? '+' : ''}
						{formatPrice(amount)}
					</Label>
				</Tooltip>
			)}

			{days > 0 && (
				<Tooltip
					content={`Срок строительства увеличен на ${days} ${declineWord(days, { base: 'д', one: 'ень', two: 'ня', five: 'ней' })}`}
					openDelay={0}
				>
					<Label>{days} дн.</Label>
				</Tooltip>
			)}
		</div>
	);
}
