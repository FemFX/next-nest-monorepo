import { declineWord } from '@manage-easy/decline-word';
import createReport from 'docx-templates';

export async function generateDocx<T>(
	template: Uint8Array<ArrayBufferLike>,
	data: T,
) {
	return createReport({
		template,
		cmdDelimiter: ['{', '}'],
		data,
		additionalJsContext: {
			СклонятьСлово: (
				value: number,
				one: string,
				two: string,
				five: string,
			) => {
				return declineWord(value, {
					base: '',
					one: one,
					two: two,
					five: five,
				});
			},
		},
	});
}
