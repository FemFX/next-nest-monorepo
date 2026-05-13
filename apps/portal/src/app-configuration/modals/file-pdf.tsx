'use client';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Xmark } from '@gravity-ui/icons';
import { Button, Divider, Icon, Modal, Text } from '@gravity-ui/uikit';
import { Viewer, Worker } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';

export const FilePDFModal = NiceModal.create<{ url: string; title: string }>(
	({ url, title }) => {
		const defaultLayoutPluginInstance = defaultLayoutPlugin();
		const modal = useModal();

		return (
			<Modal
				contentClassName="min-w-[1200px]"
				open={modal.visible}
				onOutsideClick={modal.hide}
				onClose={modal.hide}
			>
				<Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
					<div className="flex items-center justify-between p-[24px] py-[16px]">
						<Text variant="subheader-3">{title}</Text>
						<Button onClick={modal.hide}>
							<Icon data={Xmark} />
						</Button>
					</div>
					<Divider />
					<div className="max-h-[80vh] overflow-auto p-4">
						<Viewer
							plugins={[defaultLayoutPluginInstance]}
							fileUrl={url}
							localization={{
								attachment: {
									clickToDownload: 'Нажмите для загрузки',
									noAttachment: 'Вложений нет',
								},
								bookmark: {
									noBookmark: 'Закладок нет',
								},
								core: {
									askingPassword: {
										requirePasswordToOpen:
											'Для открытия этого документа требуется пароль',
										submit: 'Отправить',
									},
									wrongPassword: {
										submit: 'Отправить',
										tryAgain: 'Неверный пароль. Попробуйте ещё раз',
									},
									pageLabel: 'Страница {{pageIndex}}',
								},
								defaultLayout: {
									attachment: 'Вложение',
									bookmark: 'Закладка',
									thumbnail: 'Миниатюра',
								},
								download: {
									download: 'Скачать',
								},
								drop: {
									dragDropFile: 'Перетащите PDF-документ сюда',
								},
								fullScreen: {
									enterFullScreen: 'На весь экран',
									exitFullScreen: 'Выйти из полноэкранного режима',
								},
								localeSwitcher: {
									switchLocale: 'Сменить язык',
								},
								open: {
									openFile: 'Открыть файл',
								},
								pageNavigation: {
									enterPageNumber: 'Введите номер страницы',
									goToFirstPage: 'Первая страница',
									goToLastPage: 'Последняя страница',
									goToNextPage: 'Следующая страница',
									goToPreviousPage: 'Предыдущая страница',
								},
								print: {
									cancel: 'Отмена',
									close: 'Закрыть',
									disallowPrint: 'Печать данного документа запрещена',
									preparingDocument: 'Подготовка документа...',
									print: 'Печать',
								},
								properties: {
									author: 'Автор',
									close: 'Закрыть',
									creationDate: 'Дата создания',
									creator: 'Создатель',
									fileName: 'Имя файла',
									fileSize: 'Размер файла',
									keywords: 'Ключевые слова',
									modificationDate: 'Дата изменения',
									pageCount: 'Количество страниц',
									pdfProducer: 'Производитель PDF',
									pdfVersion: 'Версия PDF',
									showProperties: 'Показать свойства',
									subject: 'Тема',
									title: 'Заголовок',
								},
								rotate: {
									rotateBackward: 'Повернуть против часовой стрелки',
									rotateForward: 'Повернуть по часовой стрелке',
								},
								scrollMode: {
									dualPage: 'Две страницы',
									dualPageCover: 'Две страницы с обложкой',
									horizontalScrolling: 'Горизонтальная прокрутка',
									pageScrolling: 'Постраничная прокрутка',
									singlePage: 'Одна страница',
									verticalScrolling: 'Вертикальная прокрутка',
									wrappedScrolling: 'Обёрнутая прокрутка',
								},
								search: {
									close: 'Закрыть',
									enterToSearch: 'Введите для поиска',
									matchCase: 'С учётом регистра',
									nextMatch: 'Следующее совпадение',
									previousMatch: 'Предыдущее совпадение',
									search: 'Поиск',
									wholeWords: 'Целые слова',
								},
								selectionMode: {
									handTool: 'Рука',
									textSelectionTool: 'Инструмент для выделения текста',
								},
								theme: {
									switchDarkTheme: 'Переключиться на тёмную тему',
									switchLightTheme: 'Переключиться на светлую тему',
								},
								thumbnail: {
									thumbnailLabel: 'Миниатюра страницы {{pageIndex}}',
								},
								toolbar: {
									moreActions: 'Больше действий',
								},
								zoom: {
									actualSize: 'Фактический размер',
									pageFit: 'По размеру страницы',
									pageWidth: 'По ширине страницы',
									zoomDocument: 'Увеличить документ',
									zoomIn: 'Увеличить',
									zoomOut: 'Уменьшить',
								},
							}}
							enableSmoothScroll
						/>
					</div>
				</Worker>
			</Modal>
		);
	},
);
