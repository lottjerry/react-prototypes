import { useState, useEffect, useRef } from 'react';

function getPillTiming(fromIdx, toIdx) {
	const distance = Math.max(1, Math.abs(toIdx - fromIdx));
	// Scales gently from 550ms (adjacent click) up to ~850ms (full multi-dot jump)
	const totalDurationMs = 550 + (distance - 1) * 75;
	return { distance, totalDurationMs };
}

export default function PillControls({ total = 5, targetIndex = 0, onSelect }) {
	const [activeIndex, setActiveIndex] = useState(targetIndex);
	const [stepMs, setStepMs] = useState(550);
	const timersRef = useRef([]);

	const clearScheduledSteps = () => {
		timersRef.current.forEach(clearTimeout);
		timersRef.current = [];
	};

	useEffect(() => () => clearScheduledSteps(), []);

	const handleSelect = (idx) => {
		if (idx === targetIndex) return;

		clearScheduledSteps();

		const startIdx = activeIndex;
		const distance = Math.abs(idx - startIdx);
		const direction = idx > startIdx ? 1 : -1;
		const { totalDurationMs } = getPillTiming(startIdx, idx);

		onSelect?.(idx, totalDurationMs);

		// Schedule each intermediate dot step along the inverse of the card ease-out curve
		// so the pill wave decelerates in lockstep with the card track
		for (let step = 1; step <= distance; step++) {
			const prevT = Math.pow((step - 1) / distance, 1.6);
			const currT = Math.pow(step / distance, 1.6);

			const triggerAtMs = prevT * totalDurationMs;
			const durationForThisStep = Math.max(
				80,
				(currT - prevT) * totalDurationMs,
			);

			if (step === 1) {
				// Trigger the first step immediately on click with zero initial delay
				setStepMs(Math.round(durationForThisStep));
				setActiveIndex(startIdx + direction);
			} else {
				const id = setTimeout(() => {
					setStepMs(Math.round(durationForThisStep));
					setActiveIndex(startIdx + direction * step);
				}, triggerAtMs);

				timersRef.current.push(id);
			}
		}
	};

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
