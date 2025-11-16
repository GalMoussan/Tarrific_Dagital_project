import React from 'react';
import { motion } from 'framer-motion';

interface ServiceCardProps {
	icon?: React.ReactNode;
	title: string;
	description: string;
	tags?: string[];
}

const ServiceCard = ({ icon, title, description, tags }: ServiceCardProps) => {
	return (
		<motion.article
			className="glass-panel p-5 flex flex-col gap-3 hover:-translate-y-1 hover:border-brand.primary/40 transition-transform"
			whileHover={{ scale: 1.02 }}
		>
			<div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-bg-soft border border-white/10">
				{icon}
			</div>
			<h3 className="text-lg font-semibold">{title}</h3>
			<p className="text-sm text-text-soft flex-1">{description}</p>
			{tags && tags.length > 0 && (
				<div className="flex flex-wrap gap-1.5 mt-1">
					{tags.map((tag) => (
						<span
							key={tag}
							className="text-[0.7rem] px-2 py-1 rounded-full bg-bg-soft/90 border border-white/10 text-text-soft"
						>
							{tag}
						</span>
					))}
				</div>
			)}
		</motion.article>
	);
};

export default ServiceCard;