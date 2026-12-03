import { useState, useEffect } from 'react';

export default function PillControls({ total = 5 }) {
	const [targetIndex, setTargetIndex] = useState(0);
	const [activeIndex, setActiveIndex] = useState(0);

	useEffect(() => {
		if (activeIndex === targetIndex) return;

		const direction = targetIndex > activeIndex ? 1 : -1;

		const timer = setTimeout(() => {
			setActiveIndex((prev) => prev + direction);
		}, 500);

		return () => clearTimeout(timer);
	}, [activeIndex, targetIndex]);

	// p-5 (40px) + active w-8 (32px) + inactive w-2 (8px each) + gap-4 (16px each)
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
						onClick={() => setTargetIndex(idx)}
						aria-label={`Slide ${idx + 1}`}
						className={`shrink-0 h-2 rounded-full bg-zinc-900/60 transition-[width] duration-500 ease-linear cursor-pointer ${
							isActive ? 'w-8' : 'w-2'
						}`}
					/>
				);
			})}
		</div>
	);
}
