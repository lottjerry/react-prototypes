import { useState, useEffect } from 'react';

export default function PillControls({ total = 5, targetIndex = 0, onSelect }) {
	const [activeIndex, setActiveIndex] = useState(targetIndex);
	const [stepMs, setStepMs] = useState(500);

	const handleSelect = (idx) => {
		if (idx === targetIndex) return;

		// Scale per-step speed by jump distance (500ms adjacent, down to 140ms floor)
		const distance = Math.max(1, Math.abs(idx - activeIndex));
		const nextStepMs = Math.max(140, 500 - (distance - 1) * 70);
		const direction = idx > activeIndex ? 1 : -1;

		setStepMs(nextStepMs);
		onSelect?.(idx);
		// Trigger the first step immediately on click so there is zero initial delay
		setActiveIndex((prev) => prev + direction);
	};

	// Step through any remaining intermediate dots until activeIndex reaches targetIndex
	useEffect(() => {
		if (activeIndex === targetIndex) return;

		const direction = targetIndex > activeIndex ? 1 : -1;
		const timer = setTimeout(() => {
			setActiveIndex((prev) => prev + direction);
		}, stepMs);

		return () => clearTimeout(timer);
	}, [activeIndex, targetIndex, stepMs]);

	// Lock outer pill width: padding (40) + active (32) + inactive (8 each) + gaps (16 each)
	const lockedWidth = 40 + 32 + (total - 1) * 8 + (total - 1) * 16;

	return (
		<div
			style={{ width: `${lockedWidth}px` }}
			className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 rounded-full bg-white/70 backdrop-blur-sm p-5"
		>
			{Array.from({ length: total }).map((_, idx) => {
				const isActive = idx === activeIndex;

				return (
					<button
						key={idx}
						type="button"
						onClick={() => handleSelect(idx)}
						aria-label={`Slide ${idx + 1}`}
						style={{ transitionDuration: `${stepMs}ms` }}
						className={`shrink-0 h-2 rounded-full bg-zinc-900/60 transition-[width] ease-linear cursor-pointer ${
							isActive ? 'w-8' : 'w-2'
						}`}
					/>
				);
			})}
		</div>
	);
}
