import { ArrowDownToLine } from '@gravity-ui/icons';
import { AnimatePresence, motion } from 'framer-motion';

import { useUploadManagerDropAreaContext } from '@/components/(storage)/upload-modal/contexts/droparea-context';

export function UploadModalDropArea() {
	const { dropAreaVisible, getRootProps } = useUploadManagerDropAreaContext();

	const dropAreaVariants = {
		hidden: { opacity: 0, scale: 0.95 },
		visible: { opacity: 1, scale: 1 },
		exit: { opacity: 0, scale: 0.95 },
	};

	return (
		<AnimatePresence>
			{dropAreaVisible && (
				<motion.div
					{...getRootProps({ className: 'DropArea' })}
					initial="hidden"
					animate="visible"
					exit="exit"
					variants={dropAreaVariants}
					transition={{
						duration: 0.3,
						exit: { duration: 0.3, ease: 'easeInOut' },
					}}
				>
					<div className="DropTarget">
						<div className="target-content">
							<div className="icon">
								<ArrowDownToLine className="size-14" strokeWidth={2} />
							</div>
							<div className="title">
								Сбрасывайте файлы сюда, чтобы отправить их
							</div>
						</div>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
