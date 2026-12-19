import Link from "next/link";

import { DmcCta } from "@/components/dmc/dmc-cta";
import { Reveal } from "@/components/motion/reveal";
import { closingCta } from "@/lib/site-config";

export function ClosingCtaSection() {
	return (
		<section
			className="relative overflow-hidden bg-econ-dark px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
			aria-labelledby="cta-final-heading"
		>
			<div
				className="hero-orb top-0 right-10 size-56 bg-econ-green/30"
				aria-hidden="true"
			/>
			<div className="relative z-10 mx-auto max-w-4xl text-center">
				<Reveal>
					<h2
						id="cta-final-heading"
						className="font-display font-extrabold text-3xl text-white tracking-tight sm:text-4xl"
					>
						{closingCta.heading}
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-base text-white/80 leading-relaxed sm:text-lg">
						{closingCta.description}
					</p>
					<div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
						<DmcCta label={closingCta.primaryCta} />
						<Link
							href="/#solucao-plataforma"
							className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 font-display font-semibold text-sm text-white tracking-wide transition-colors hover:bg-white/10"
						>
							{closingCta.secondaryCta}
						</Link>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
