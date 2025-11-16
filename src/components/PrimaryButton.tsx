import React from 'react';
import { motion } from 'framer-motion';

interface PrimaryButtonProps {
	children?: React.ReactNode;
	onClick?: () => void;
	href?: string;
}

const PrimaryButton = ({ children, onClick, href }: PrimaryButtonProps) => {
	const common =
		'inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand.primary text-bg text-sm sm:text-base font-semibold shadow-soft hover:bg-brand.accent transition relative overflow-hidden';

	if (href) {
		return (
			<motion.a
				whileTap={{ scale: 0.96 }}
				href={href}
				className={common}
			>
				<span className="relative z-10">{children}</span>
				<span className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-20 transition" />
			</motion.a>
		);
	}

	return (
		<motion.button
			type="button"
			whileTap={{ scale: 0.96 }}
			onClick={onClick}
			className={common}
		>
			<span className="relative z-10">{children}</span>
			<span className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-20 transition" />
		</motion.button>
	);
};

export default PrimaryButton;