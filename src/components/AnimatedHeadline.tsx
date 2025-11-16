import { motion } from 'framer-motion';

interface AnimatedHeadlineProps {
	lines: string[];
}

const AnimatedHeadline = ({ lines }: AnimatedHeadlineProps) => {
	return (
		<div className="space-y-2 sm:space-y-3">
			{lines.map((line, index) => (
				<motion.h1
					key={line}
					className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
					style={{
						backgroundImage:
							'linear-gradient(120deg,#ffffff,#12f0ff,#7f5dff,#48c5ff)',
						WebkitBackgroundClip: 'text',
						color: 'transparent',
					}}
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.1 * index, duration: 0.6 }}
				>
					{line}
				</motion.h1>
			))}
		</div>
	);
};

export default AnimatedHeadline;