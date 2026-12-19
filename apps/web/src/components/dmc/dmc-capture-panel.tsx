"use client";

import Link from "next/link";
import { useState } from "react";

import { ContactRequestForm } from "@/components/sections/contact-request-form";
import { dmcLanding } from "@/lib/site-config";

export function DmcCapturePanel() {
	const [submitted, setSubmitted] = useState(false);

	if (submitted) {
		return (
			<div
				className="rounded-3xl border border-econ-green/15 bg-white p-6 shadow-[0_20px_50px_rgba(0,77,64,0.1)] sm:p-8"
				role="status"
			>
				<p className="font-display font-semibold text-econ-green text-xs uppercase tracking-[0.18em]">
					Próximo passo
				</p>
				<h2 className="mt-3 font-display font-extrabold text-2xl text-econ-dark">
					{dmcLanding.successTitle}
				</h2>
				<p className="mt-3 text-econ-dark/75 leading-relaxed">
					{dmcLanding.successDescription}
				</p>
				<div className="mt-6 flex flex-col gap-3 sm:flex-row">
					<Link
						href="/#solucao-plataforma"
						className="inline-flex min-h-12 items-center justify-center rounded-full bg-econ-orange px-6 font-display font-semibold text-sm text-white tracking-wide"
					>
						Conhecer a Plataforma
					</Link>
					<Link
						href="/"
						className="inline-flex min-h-12 items-center justify-center rounded-full border border-econ-dark/15 px-6 font-display font-semibold text-econ-dark text-sm tracking-wide"
					>
						Voltar para a Home
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="rounded-3xl border border-econ-green/15 bg-white p-6 shadow-[0_20px_50px_rgba(0,77,64,0.1)] sm:p-8">
			<h2 className="font-display font-extrabold text-2xl text-econ-dark">
				{dmcLanding.formHeading}
			</h2>
			<p className="mt-3 text-econ-dark/75 text-sm leading-relaxed sm:text-base">
				{dmcLanding.formDescription}
			</p>
			<div className="mt-6">
				<ContactRequestForm
					interest="dmc"
					submitLabel={dmcLanding.formSubmit}
					successToast={false}
					onSuccess={() => setSubmitted(true)}
				/>
			</div>
		</div>
	);
}
