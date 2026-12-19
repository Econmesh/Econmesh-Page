import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { siteConfig } from "@/lib/site-config";

type DmcCtaProps = {
	label: string;
	className?: string;
};

export function DmcCta({ label, className = "" }: DmcCtaProps) {
	return (
		<Link
			href={siteConfig.dmcPath}
			className={`cta-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-econ-orange px-6 py-3 text-center font-display font-semibold text-sm text-white tracking-wide hover:bg-econ-orange/95 focus-visible:outline-2 focus-visible:outline-econ-orange focus-visible:outline-offset-2 ${className}`.trim()}
		>
			{label}
			<ArrowRight className="size-4 shrink-0" aria-hidden="true" />
		</Link>
	);
}
