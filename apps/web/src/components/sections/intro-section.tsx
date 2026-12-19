import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/lib/site-config";

export function IntroSection() {
	return (
		<section
			id="sobre"
			className="bg-econ-cream px-4 pt-16 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:px-8 lg:pt-24 lg:pb-14"
			aria-labelledby="sobre-heading"
		>
			<Reveal className="mx-auto max-w-3xl text-center">
				<h2
					id="sobre-heading"
					className="font-display font-extrabold text-3xl text-econ-dark uppercase tracking-wide sm:text-4xl"
				>
					{siteConfig.name}
				</h2>
				<p className="mt-6 font-bold font-display text-base text-econ-green leading-relaxed sm:text-lg">
					Nós somos uma CleanTech que tem como desafio oferecer soluções
					tecnológicas para a transição circular.
				</p>
				<p className="mt-4 text-base text-econ-dark/75 leading-relaxed">
					O DMC abre essa jornada: diagnostica a maturidade da empresa e prepara
					o caminho para as soluções da plataforma.
				</p>
			</Reveal>
		</section>
	);
}
