import React from 'react';
import { motion } from 'framer-motion';

interface SectionShellProps {
	eyebrow?: string;
	title: string;
	description?: string;
	children?: React.ReactNode;
}

const SectionShell = ({ eyebrow, title, description, children }: SectionShellProps) => {
	return (
		<motion.section
			className="mt-16"
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6 }}
			viewport={{ once: true, amount: 0.2 }}
		>
			<div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
				<div>
					{eyebrow && (
						<p className="text-xs uppercase tracking-[0.25em] text-brand.primary mb-2">
							{eyebrow}
						</p>
					)}
					<h2 className="text-2xl sm:text-3xl font-semibold mb-2">{title}</h2>
					{description && (
						<p className="text-sm text-text-soft max-w-xl">{description}</p>
					)}
				</div>
			</div>
			{children}
		</motion.section>
	);
};

export default SectionShell;