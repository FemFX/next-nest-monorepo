import { Checkbox } from '@gravity-ui/uikit';
import { For } from '@manage-easy/ui';

export function PasswordCriteria({ password }: { password: string }) {
	const strength = passwordStrength(password);

	const progressBarClasses = [
		'h-2 rounded transition-all duration-300',
		strength === 0 ? 'bg-gray-300' : '',
		strength === 1 ? 'bg-red-500' : '',
		strength === 2 ? 'bg-orange-500' : '',
		strength === 3 ? 'bg-yellow-500' : '',
		strength === 4 ? 'bg-blue-500' : '',
		strength === 5 ? 'bg-green-500' : '',
	].join(' ');

	const criteria = [
		{ text: 'Минимум 8 символов', isMet: password.length >= 8 },
		{ text: 'Хотя бы одна заглавная буква', isMet: /[A-Z]/.test(password) },
		{ text: 'Хотя бы одна строчная буква', isMet: /[a-z]/.test(password) },
		{ text: 'Хотя бы одна цифра', isMet: /[0-9]/.test(password) },
		{
			text: 'Хотя бы один специальный символ',
			isMet: /[^A-Za-z0-9]/.test(password),
		},
	];

	return (
		<>
			<ul className="mt-2">
				<For each={criteria}>
					{(criterion, index) => (
						<li key={index} className="flex items-center gap-2 text-black">
							<Checkbox checked={criterion.isMet} />
							{criterion.text}
						</li>
					)}
				</For>
			</ul>
			<div className="mt-4 rounded bg-gray-200">
				<div
					className={progressBarClasses}
					style={{ width: `${(strength / 5) * 100}%` }}
				/>
			</div>
		</>
	);
}
const passwordStrength = (password: string) => {
	let strength = 0;

	if (password.length >= 8) strength++;
	if (/[A-Z]/.test(password)) strength++;
	if (/[a-z]/.test(password)) strength++;
	if (/[0-9]/.test(password)) strength++;
	if (/[^A-Za-z0-9]/.test(password)) strength++;

	return strength;
};
