const testimonials = [
	{
		name: 'Growth Lead, SaaS Scaleup',
		quote: '“They turned our paid search into a compound growth machine.”',
	},
	{
		name: 'CMO, Global Marketplace',
		quote: '“Rare blend of creative madness and ruthless performance.”',
	},
	{
		name: 'Founder, DTC Brand',
		quote: '“We finally feel like experimentation is a superpower.”',
	},
];

const TestimonialMarquee = () => {
	const doubled = [...testimonials, ...testimonials];

	return (
		<section className="mt-16 glass-panel p-4 sm:p-6">
			<div className="flex items-center justify-between mb-3 gap-2">
				<p className="text-xs uppercase tracking-[0.2em] text-brand.primary">
					Partners on board
				</p>
				<span className="text-xs text-text-soft">
					Always experimenting. Always shipping.
				</span>
			</div>
			<div className="overflow-hidden">
				<div className="marquee-track gap-6">
					{doubled.map((t, idx) => (
						<figure
							key={`${t.name}-${idx}`}
							className="min-w-[230px] sm:min-w-[320px] max-w-xs bg-bg-soft/80 border border-white/10 rounded-2xl px-4 py-3"
						>
							<p className="text-sm text-text-soft mb-2">{t.quote}</p>
							<figcaption className="text-xs font-semibold text-text">
								{t.name}
							</figcaption>
						</figure>
					))}
				</div>
			</div>
		</section>
	);
};

export default TestimonialMarquee;