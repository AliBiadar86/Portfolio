import React, { type FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ModalBaseProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

const backdropVariants = { visible: { opacity: 1 }, hidden: { opacity: 0 } };
const modalVariants = { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } };

const ModalBase: FC<ModalBaseProps> = ({ isOpen, onClose, children }) => {
    return (
        <AnimatePresence>
        {isOpen && (
            <motion.div
                className="fixed inset-0 flex items-center justify-center z-50"
                initial="hidden"
                animate="visible"
                exit="hidden"
            >
            {/* Backdrop */}
            <motion.div
                className="absolute inset-0 bg-black bg-opacity-20"
                variants={backdropVariants}
                onClick={onClose}
            />
            {/* Modal content */}
                <motion.div
                    className="z-10 relative text-black"
                    variants={modalVariants}
                >
                    {children}
                </motion.div>
            </motion.div>
        )}
        </AnimatePresence>
    );
};

export default ModalBase;
