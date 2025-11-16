import SectionShell from '../components/SectionShell';
import TeamGrid from '../components/TeamGrid';

const AboutPage = () => {
	return (
		<div>
			<SectionShell
				eyebrow="The crew"
				title="We’re a small team obsessed with big levers."
				description="Strategists, creatives, analysts and builders working as one growth crew. No silos. No hand-offs to nowhere."
			>
				<TeamGrid />
			</SectionShell>

			<SectionShell
				eyebrow="How we work together"
				title="We plug into your team like an extension, not a vendor."
			>
				<div className="glass-panel p-6 space-y-4 text-sm text-text-soft">
					<p>
						We join your Slack, your Notion, your analytics stack. We agree on
						KPIs, then co-design a roadmap of experiments and initiatives. Your
						team stays in control—we amplify.
					</p>
					<ul className="list-disc list-inside space-y-1">
						<li>Weekly growth sync with clear actions & owners.</li>
						<li>Written test briefs and debriefs for every experiment.</li>
						<li>Radical transparency on performance & learnings.</li>
					</ul>
				</div>
			</SectionShell>
		</div>
	);
};

export default AboutPage;