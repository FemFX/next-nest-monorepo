import { Command, Ctx, Hears, Sender, Start, Update } from 'nestjs-telegraf';
import type { Update as TelegramUpdateType } from 'typegram';
import { UpdateType } from '../../common/decorators/update-type.decorator';
import type { Context } from '../../interfaces/context.interface';
import { HELLO_SCENE_ID, WIZARD_SCENE_ID } from './constants';

@Update()
export class GreeterUpdate {
	@Start()
	onStart(): string {
		return 'Say hello to me';
	}

	@Hears(['hi', 'hello', 'hey', 'qq'])
	onGreetings(
		@UpdateType() updateType: TelegramUpdateType,
		@Sender('first_name') firstName: string,
	): string {
		return `Hey ${firstName}`;
	}

	@Command('scene')
	async onSceneCommand(@Ctx() ctx: Context): Promise<void> {
		await ctx.scene.enter(HELLO_SCENE_ID);
	}

	@Command('wizard')
	async onWizardCommand(@Ctx() ctx: Context): Promise<void> {
		await ctx.scene.enter(WIZARD_SCENE_ID);
	}
}
