import { LinkButton } from '@/components/ui/link-button';
import { env } from '@/lib/env';

export function YandexOAuthButton() {
	return (
		<LinkButton
			className="w-full"
			href={`${env.NEXT_PUBLIC_API_URL}/api/oauth/yandex/authorize`}
			size="l"
			view="outlined-action"
			prefetch={false}
		>
			Войти с Yandex ID
		</LinkButton>
	);
}
