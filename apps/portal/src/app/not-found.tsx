import { BackButton } from '@/components/ui/back-button';
import { LinkButton } from '@/components/ui/link-button';

export default function NotFound() {
	return (
		<div className="h-svh">
			<div className="m-auto flex size-full flex-col items-center justify-center gap-2">
				<h1 className="text-[7rem] font-bold leading-tight">404</h1>
				<span className="font-medium">Страница не найдена</span>
				<p className="text-center text-muted-foreground">
					Кажется, страница, которую вы ищете,
					<br />
					не существует или могла быть удалена.
				</p>
				<div className="mt-6 flex gap-4">
					<BackButton>Назад</BackButton>
					<LinkButton href="/">Главная</LinkButton>
				</div>
			</div>
		</div>
	);
}
