"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";

import {
	ContactRequestForm,
	type ContactRequestInterest,
} from "./contact-request-form";

export type { ContactRequestInterest };

type ContactRequestDialogProps = {
	interest: ContactRequestInterest;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	title: string;
	description: string;
	requireAddress?: boolean;
};

export function ContactRequestDialog({
	interest,
	open,
	onOpenChange,
	title,
	description,
	requireAddress = false,
}: ContactRequestDialogProps) {
	const titleId = useId();
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		if (open && !dialog.open) {
			dialog.showModal();
		} else if (!open && dialog.open) {
			dialog.close();
		}
	}, [open]);

	return (
		<dialog
			ref={dialogRef}
			aria-labelledby={titleId}
			className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-econ-green/15 bg-econ-cream p-0 text-econ-dark shadow-2xl backdrop:bg-econ-dark/45"
			onClose={() => onOpenChange(false)}
		>
			<div className="flex items-start justify-between gap-4 border-econ-green/10 border-b px-5 py-4 sm:px-6">
				<div>
					<h2
						id={titleId}
						className="font-display font-extrabold text-econ-dark text-lg uppercase tracking-wide sm:text-xl"
					>
						{title}
					</h2>
					<p className="mt-1 text-econ-dark/70 text-sm leading-relaxed">
						{description}
					</p>
				</div>
				<button
					type="button"
					onClick={() => onOpenChange(false)}
					className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-econ-dark/60 transition-colors hover:bg-econ-green/10 hover:text-econ-dark"
					aria-label="Fechar"
				>
					<X className="size-5" aria-hidden="true" />
				</button>
			</div>

			<div className="px-5 py-5 sm:px-6">
				{open ? (
					<ContactRequestForm
						interest={interest}
						requireAddress={requireAddress}
						showCancel
						onCancel={() => onOpenChange(false)}
						onSuccess={() => onOpenChange(false)}
					/>
				) : null}
			</div>
		</dialog>
	);
}
