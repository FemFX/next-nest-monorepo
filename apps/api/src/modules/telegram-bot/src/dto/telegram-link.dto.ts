import { Type } from '@sinclair/typebox';

// export class TelegramLinkDto {
// 	link: string;

// 	constructor(link: string) {
// 		this.link = link;
// 	}
// }
export const TelegramLinkDto = Type.Object({
	link: Type.String(),
});
