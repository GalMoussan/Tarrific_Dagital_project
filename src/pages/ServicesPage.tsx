import SectionShell from '../components/SectionShell';
import ServiceCard from '../components/ServiceCard';

const ServicesPage = () => {
	return (
		<div>
			<SectionShell
				eyebrow="Services"
				title="Our growth operating system."
				description="Every engagement is custom, but these are the pillars we build with."
			>
				<div className="grid gap-6 md:grid-cols-3">
					<ServiceCard
						icon={<span>🧭</span>}
						title="Strategy & discovery"
						description="We map your funnel, audiences, and constraints to find where experiments can unlock outsized gains."
						tags={['Audit', 'North Star KPIs', 'Experiment backlog']}
					/>
					<ServiceCard
						icon={<span>🚀</span>}
						title="Acquisition & media"
						description="Performance campaigns across search, social, and programmatic designed for testability and learning."
						tags={['Google Ads', 'Meta', 'Programmatic']}
					/>
					<ServiceCard
						icon={<span>🧲</span>}
						title="Activation & landing pages"
						description="High-velocity iteration on landing pages, onboarding flows, and key funnel steps."
						tags={['CRO', 'UX tests', 'Messaging']}
					/>
					<ServiceCard
						icon={<span>📊</span>}
						title="Tracking & analytics"
						description="Hardening your measurement so every decision is grounded in trustworthy data."
						tags={['Attribution', 'Server-side tracking', 'Dashboards']}
					/>
					<ServiceCard
						icon={<span>🎨</span>}
						title="Creative testing"
						description="We tailor creative concepts to specific hypotheses and audience insights."
						tags={['Concepts', 'Ad/storyboards', 'Content systems']}
					/>
					<ServiceCard
						icon={<span>🤝</span>}
						title="In-house team enablement"
						description="We train your team in experimentation and performance so the impact compounds long after we start."
						tags={['Training', 'Playbooks', 'Templates']}
					/>
				</div>
			</SectionShell>

			<SectionShell
				eyebrow="Story"
				title="We started as media buyers. We stayed because of experiments."
			>
				<div className="glass-panel p-6 sm:p-8 text-sm text-text-soft space-y-3">
					<p>
						Terrific Agency was born from a simple frustration: campaigns were
						being launched, but experiments weren’t really being run. Dashboards
						looked impressive, but learning was shallow.
					</p>
					<p>
						We decided to build a growth studio where experimentation is the
						product—where creative, media, and measurement work as one loop
						instead of three different departments.
					</p>
					<p>
						Today we partner with ambitious teams that want something deeper
						than an agency. They want a crew that’s in the trenches with them.
					</p>
				</div>
			</SectionShell>
		</div>
	);
};

export default ServicesPage;
