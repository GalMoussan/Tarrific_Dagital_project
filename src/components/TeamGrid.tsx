interface Member {
	name: string;
	title: string;
	quote: string;
	avatarColor: string;
}

const crew: Member[] = [
	{
		name: 'Gal',
		title: 'Captain of Growth',
		quote: 'I translate chaos into clear, compounding KPIs.',
		avatarColor: 'from-brand.primary to-brand.secondary',
	},
	{
		name: 'Niv',
		title: 'Creative Navigator',
		quote: 'I break the rules, then A/B test the new ones.',
		avatarColor: 'from-brand.purple to-brand.secondary',
	},
	{
		name: 'Ofek',
		title: 'Tracking Architect',
		quote: 'Every experiment deserves perfect measurement.',
		avatarColor: 'from-brand.secondary to-brand.primary',
	},
	{
		name: 'Dorit',
		title: 'Finance Ops',
		quote: 'The numbers tell the story. I keep them honest.',
		avatarColor: 'from-brand.primary to-brand.purple',
	},
];

const TeamGrid = () => {
	return (
		<div className="grid gap-6 sm:grid-cols-2">
			{crew.map((m) => (
				<article
					key={m.name}
					className="glass-panel p-5 flex gap-4 hover:-translate-y-1 transition-transform"
				>
					<div
						className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${m.avatarColor} flex items-center justify-center text-bg font-bold text-xl`}
					>
						{m.name[0]}
					</div>
					<div className="space-y-1">
						<h3 className="text-base font-semibold">{m.name}</h3>
						<p className="text-xs uppercase tracking-[0.14em] text-brand.primary">
							{m.title}
						</p>
						<p className="text-sm text-text-soft mt-2">“{m.quote}”</p>
					</div>
				</article>
			))}
		</div>
	);
};

export default TeamGrid;