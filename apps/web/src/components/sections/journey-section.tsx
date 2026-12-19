import { Reveal } from "@/components/motion/reveal";
import { journey } from "@/lib/site-config";

export function JourneySection() {
	return (
		<section
			id="jornada"
			className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
			aria-labelledby="jornada-heading"
		>
			<div className="mx-auto max-w-7xl">
				<Reveal className="mx-auto max-w-3xl text-center">
					<p className="font-display font-semibold text-econ-green text-xs uppercase tracking-[0.18em]">
						Jornada Econmesh
					</p>
					<h2
						id="jornada-heading"
						className="mt-3 font-display font-extrabold text-2xl text-econ-dark tracking-tight sm:text-3xl"
					>
						{journey.heading}
					</h2>
					<p className="mt-4 text-base text-econ-dark/75 leading-relaxed sm:text-lg">
						{journey.subheading}
					</p>
				</Reveal>

				<ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
					{journey.steps.map((step, index) => (
						<li key={step.id}>
							<Reveal
								delay={
									index === 0 ? undefined : (Math.min(index, 3) as 1 | 2 | 3)
								}
							>
								<article className="relative h-full rounded-2xl border border-econ-green/10 bg-econ-cream p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
									<p className="font-display font-extrabold text-econ-orange text-sm tracking-[0.2em]">
										0{index + 1}
									</p>
									<h3 className="mt-3 font-bold font-display text-econ-dark text-lg">
										{step.title}
									</h3>
									<p className="mt-3 text-econ-dark/75 text-sm leading-relaxed">
										{step.description}
									</p>
								</article>
							</Reveal>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
