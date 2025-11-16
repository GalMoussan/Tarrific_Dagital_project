import { Link } from 'react-router-dom';
import AnimatedHeadline from '../components/AnimatedHeadline';
import PrimaryButton from '../components/PrimaryButton';
import TestimonialMarquee from '../components/TestimonialMarquee';
import SectionShell from '../components/SectionShell';
import ServiceCard from '../components/ServiceCard';

const HomePage = () => {
	return (
		<div className="relative">
			{/* Decorative hero blobs */}
			<div
				className="hero-layer bg-brand.primary/20 w-52 h-52 -left-10 -top-24"
				aria-hidden
			/>
			<div
				className="hero-layer bg-brand.purple/18 w-60 h-60 right-0 top-20"
				aria-hidden
			/>
			<div
				className="hero-layer bg-brand.secondary/16 w-72 h-72 left-1/3 -bottom-16"
				aria-hidden
			/>

			{/* Hero */}
			<section className="relative pt-4 sm:pt-10 pb-4 sm:pb-12">
				<div className="grid lg:grid-cols-[1.4fr,1fr] gap-10 items-center">
					<div className="space-y-6">
						<p className="text-xs uppercase tracking-[0.2em] text-brand.primary">
							COME ABOARD
						</p>
						<AnimatedHeadline
							lines={[
								'We design experiments,',
								'not just campaigns.',
							]}
						/>
						<p className="text-sm sm:text-base text-text-soft max-w-xl">
							Terrific Agency is a digital growth crew mixing performance
							marketing, creative testing, and obsessive measurement to help you
							compound results every month.
						</p>
						<div className="flex flex-wrap gap-3 items-center">
							<PrimaryButton href="/contact">Start a growth sprint</PrimaryButton>
							<Link
								to="/services"
								className="text-sm text-text-soft hover:text-brand.primary underline-offset-4 hover:underline"
							>
								Explore how we work
							</Link>
						</div>
						<div className="flex flex-wrap gap-6 text-xs text-text-soft mt-4">
							<div>
								<p className="font-semibold text-text">+120%</p>
								<p>Avg. YoY performance lift</p>
							</div>
							<div>
								<p className="font-semibold text-text">26M+</p>
								<p>Clicks optimized per year</p>
							</div>
							<div>
								<p className="font-semibold text-text">12</p>
								<p>Markets we actively scale</p>
							</div>
						</div>
					</div>

					<div className="relative glass-panel px-5 py-6 flex flex-col gap-4 animate-float-soft">
						<p className="text-xs uppercase tracking-[0.2em] text-brand.primary">
							LIVE EXPERIMENT CLUSTER
						</p>
						<p className="text-sm text-text-soft">
							We treat your growth stack as a living lab: structured tests,
							clear KPIs, and fast iteration across channels.
						</p>
						<ul className="text-xs space-y-2 text-text-soft">
							<li className="flex justify-between">
								<span>Creative concepts A/B</span>
								<span className="text-brand.primary">Running</span>
							</li>
							<li className="flex justify-between">
								<span>Landing page variants</span>
								<span className="text-brand.primary/80">Queued</span>
							</li>
							<li className="flex justify-between">
								<span>Bid strategy scenarios</span>
								<span className="text-brand.primary/60">Analyzing</span>
							</li>
						</ul>
						<div className="mt-2 flex items-center justify-between text-xs text-text-soft/80">
							<span>Updated in real-time</span>
							<span className="inline-flex items-center gap-1">
								<span className="w-2 h-2 rounded-full bg-brand.primary animate-pulse" />
								<span>Experimenting now</span>
							</span>
						</div>
					</div>
				</div>
			</section>

			{/* Testimonials marquee */}
			<TestimonialMarquee />

			{/* Services teaser */}
			<SectionShell
				eyebrow="What we do"
				title="From first click to revenue, we optimize the whole story."
				description="Our crew plugs into your existing stack—media, analytics, product—and builds a continuous experimentation engine."
			>
				<div className="grid gap-6 md:grid-cols-3">
					<ServiceCard
						icon={<span className="text-lg">📈</span>}
						title="Performance marketing"
						description="Search, social, and display campaigns that are designed to be tested, not just launched."
						tags={['Paid Search', 'Paid Social', 'Programmatic']}
					/>
					<ServiceCard
						icon={<span className="text-lg">🎯</span>}
						title="Growth KPI management"
						description="We align on the KPIs that really matter, then back into experiments that move them."
						tags={['Cohort LTV', 'CAC & Payback', 'ROAS']}
					/>
					<ServiceCard
						icon={<span className="text-lg">🧪</span>}
						title="Tracking & measurement"
						description="We harden your tracking so every test is trustworthy—server-side, pixels, events, and dashboards."
						tags={['Attribution', 'Server-side tags', 'Data Studio']}
					/>
				</div>
			</SectionShell>

			{/* Philosophy / growth concept */}
			<SectionShell
				eyebrow="Growth philosophy"
				title="We ship small, weird, and often."
				description="Terrific growth doesn’t come from one big bet. It comes from many small, well-designed experiments that never stop."
			>
				<div className="glass-panel p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-center">
					<div className="flex-1 space-y-3">
						<p className="text-sm text-text-soft">
							We help your team fall in love with iteration: fast hypotheses,
							clean test design, and ruthless debriefs. No vanity tests. No
							dead dashboards.
						</p>
						<ul className="text-sm text-text-soft space-y-1">
							<li>→ A shared experimentation backlog.</li>
							<li>→ Weekly growth standups, no fluff.</li>
							<li>→ Clear documentation of every test.</li>
						</ul>
					</div>
					<div className="flex-1 w-full">
						<div className="h-40 sm:h-48 bg-gradient-to-br from-brand.purple/30 via-brand.primary/20 to-brand.secondary/40 rounded-2xl relative overflow-hidden">
							<div className="absolute inset-0 flex items-end justify-between px-4 pb-3 text-xs text-text-soft">
								<div>
									<p className="text-[0.65rem] uppercase tracking-[0.2em] text-brand.primary">
										EXPERIMENT VELOCITY
									</p>
									<p>More tests, better insights.</p>
								</div>
								<p className="text-2xl font-bold text-text">+38%</p>
							</div>
							<div className="absolute inset-x-4 bottom-10 flex gap-1">
								{[12, 19, 24, 28, 30, 35, 46].map((h, i) => (
									<div
										key={i}
										className="flex-1 bg-bg-soft/30 rounded-full overflow-hidden"
									>
										<div
											style={{ height: `${h}%` }}
											className="w-full bg-brand.primary/80"
										/>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</SectionShell>
		</div>
	);
};

export default HomePage;