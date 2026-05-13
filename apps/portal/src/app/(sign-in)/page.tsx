import { SignInForm } from './_components/sign-in-form';
import { YandexOAuthButton } from './_components/yandex-oauth-button';

export default function SignInPage() {
	return (
		<main className="relative flex h-screen w-screen flex-col items-center justify-center sm:px-4">
			<div className="absolute inset-0 z-0">
				<video
					autoPlay
					loop
					muted
					playsInline
					className="h-screen w-screen object-cover"
				>
					<source
						src="https://storage.yandexcloud.net/svod-portal/videos/auth.mp4"
						type="video/mp4"
					/>
				</video>
			</div>
			<div className="absolute inset-0 z-10 bg-black opacity-20" />
			<div className="relative z-20 w-full space-y-6 text-gray-600 sm:max-w-md">
				<h3 className="mt-5 text-center text-2xl font-bold text-white sm:text-3xl">
					Войдите в аккаунт
				</h3>
				<div className="space-y-8 bg-white p-4 py-6 shadow-sm sm:rounded-lg sm:p-6">
					<SignInForm />
					<div className="relative">
						<span className="block h-px w-full bg-gray-300" />
						<p className="absolute inset-x-0 -top-2 mx-auto inline-block w-fit bg-white px-2 text-center text-sm font-normal not-italic leading-[18px] text-[#85889E]">
							или
						</p>
					</div>
					<YandexOAuthButton />
				</div>
			</div>
		</main>
	);
}
