// import { toaster } from '@gravity-ui/uikit/toaster-singleton';
import { toast } from 'sonner';

export function successToast(id: string, title: string) {
	toast.success('Успешно', { id, description: title });
}
export function errorToast(id: string, title: string) {
	toast.error('Ошибка', { id, description: title });
}
