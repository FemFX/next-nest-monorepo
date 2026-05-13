import {
	CallHandler,
	ExecutionContext,
	Injectable,
	Logger,
	NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
	private readonly logger = new Logger(LoggingInterceptor.name);

	// biome-ignore lint: reason
	intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
		// Извлекаем имя контроллера и метода
		const controllerName = context.getClass().name;
		const handlerName = context.getHandler().name;
		const now = Date.now();

		return next.handle().pipe(
			tap(() => {
				this.logger.log(
					`Запрос направлен в контроллер: ${controllerName}, метод: ${handlerName}. Время обработки: ${Date.now() - now}ms`,
				);
			}),
		);
	}
}
