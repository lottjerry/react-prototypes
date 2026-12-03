import { useState, useEffect } from 'react';

/**
 * PillControls
 * A fixed-position, glassmorphic pagination pill inspired by Apple's highlight controls.
 *
 * Key behaviors:
 * - Sequential stepping: Clicking a distant dot ripples through every intermediate dot
 *   instead of teleporting directly to the destination.
 * - Distance-scaled speed: Adjacent clicks use a standard 500ms transition, while longer
 *   jumps accelerate proportionally per step so far jumps stay responsive.
 * - Rigid outer container: Calculates and locks the exact pixel width of the outer pill
 *   and pairs `ease-linear` transitions so the capsule never expands or contracts mid-step.
 *
 * @param {Object} props
 * @param {number} [props.total=7] - Total number of pagination dots/slides to render.
 */
export default function PillControls({ total = 7 }) {
	// The final destination dot index that the user clicked on.
	const [targetIndex, setTargetIndex] = useState(0);

	// The currently expanded dot index shown on screen (steps toward targetIndex one by one).
	const [activeIndex, setActiveIndex] = useState(0);

	// Duration in milliseconds for a single step (both the timer interval and CSS width transition).
	const [stepMs, setStepMs] = useState(500);

	/**
	 * Handles user clicks on any pagination dot.
	 * Calculates how far the click is from the current active dot and scales the per-step speed.
	 *
	 * @param {number} idx - The zero-based index of the clicked dot.
	 */
	const handleSelect = (idx) => {
		// Ignore clicks if we are already heading to (or resting on) this exact dot.
		if (idx === targetIndex) return;

		// Calculate how many dots away the clicked dot is (minimum of 1 step).
		const distance = Math.max(1, Math.abs(idx - activeIndex));

		// Scale speed by distance:
		// - Distance 1 (adjacent): 500ms per step
		// - Each additional dot reduces step time by 70ms
		// - Clamped at a 140ms minimum floor so far jumps remain visible and smooth
		const nextStepMs = Math.max(140, 500 - (distance - 1) * 70);

		setStepMs(nextStepMs);
		setTargetIndex(idx);
	};

	/**
	 * Sequential ripple effect:
	 * Whenever `activeIndex` hasn't reached `targetIndex` yet, schedule a single step
	 * (+1 forward or -1 backward) after `stepMs` milliseconds.
	 * Updating `activeIndex` re-runs this effect until `activeIndex === targetIndex`.
	 */
	useEffect(() => {
		// Stop once the active pill arrives at the user's selected destination.
		if (activeIndex === targetIndex) return;

		// Determine whether to step right (+1) or left (-1).
		const direction = targetIndex > activeIndex ? 1 : -1;

		// Wait for the current CSS width transition (`stepMs`) to complete before moving to the next dot.
		const timer = setTimeout(() => {
			setActiveIndex((prev) => prev + direction);
		}, stepMs);

		// Cleanup timer if the user clicks a different dot mid-animation or the component unmounts.
		return () => clearTimeout(timer);
	}, [activeIndex, targetIndex, stepMs]);

	/**
	 * Exact locked outer pill width (in pixels) to eliminate container jitter:
	 * - Horizontal padding (`p-5`): 20px left + 20px right = 40px
	 * - One active pill (`w-8`): 32px
	 * - Remaining inactive dots (`w-2`): (total - 1) * 8px
	 * - Gaps between dots (`gap-4`): (total - 1) * 16px
	 *
	 * Because one dot is always 32px and the rest are always 8px, locking this exact sum
	 * guarantees the outer frosted capsule never shifts or pulses in size.
	 */
	const lockedWidth = 40 + 32 + (total - 1) * 8 + (total - 1) * 16;

	return (
		<div
			// Apply the calculated rigid pixel width inline so Tailwind doesn't resize dynamically.
			style={{ width: `${lockedWidth}px` }}
			// Fixed at bottom-center of viewport (`fixed bottom-8 left-1/2 -translate-x-1/2 z-50`),
			// with white frosted glassmorphism (`bg-white/70 backdrop-blur-sm`) and tight `gap-4` spacing.
			className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 rounded-full bg-white/70 backdrop-blur-sm p-5"
		>
			{Array.from({ length: total }).map((_, idx) => {
				// True only for the single dot currently expanded during the ripple or at rest.
				const isActive = idx === activeIndex;

				return (
					<button
						key={idx}
						type="button"
						onClick={() => handleSelect(idx)}
						aria-label={`Slide ${idx + 1}`}
						// Sync the CSS width transition duration directly with the JS `stepMs` timer.
						// Paired with `ease-linear`, the shrinking dot (-24px) and growing dot (+24px)
						// change at the exact same rate per frame, keeping total inner width constant.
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
