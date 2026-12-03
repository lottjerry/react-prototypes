import { useState, useRef } from 'react';
import HighlightCard from './components/HighlightCard';
import PillControls from './components/PillControls';

const HIGHLIGHTS = [
	{
		id: 1,
		subtitle: 'Design',
		title: 'Crafted with precision. Built to stand out.',
		image: '/flowers.jpg',
		darkText: false,
	},
	{
		id: 2,
		subtitle: 'Performance',
		title: 'Smooth, responsive motion at every step.',
		className: 'bg-zinc-900',
		darkText: false,
	},
	{
		id: 3,
		subtitle: 'Display',
		title: 'Edge-to-edge clarity in any lighting.',
		className: 'bg-zinc-200',
		darkText: true,
	},
	{
		id: 4,
		subtitle: 'Architecture',
		title: 'Modular components ready to scale.',
		className: 'bg-neutral-800',
		darkText: false,
	},
	{
		id: 5,
		subtitle: 'Experience',
		title: 'Every detail tuned for effortless control.',
		image: '/flowers.jpg',
		darkText: false,
	},
	{
		id: 6,
		subtitle: 'Architecture',
		title: 'Modular components ready to scale.',
		className: 'bg-neutral-800',
		darkText: false,
	},
	{
		id: 7,
		subtitle: 'Experience',
		title: 'Every detail tuned for effortless control.',
		image: '/flowers.jpg',
		darkText: false,
	},
];

export default function App() {
	const [currentIndex, setCurrentIndex] = useState(0);
	const trackRef = useRef(null);
	const animFrameRef = useRef(null);

	const handleSelectSlide = (idx, totalDurationMs) => {
		setCurrentIndex(idx);

		const track = trackRef.current;
		const card = track?.children[idx];
		if (!track || !card) return;

		// Cancel any in-flight scroll animation if interrupted mid-flight
		if (animFrameRef.current) {
			cancelAnimationFrame(animFrameRef.current);
		}

		const startLeft = track.scrollLeft;
		const targetLeft =
			card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
		const delta = targetLeft - startLeft;
		const startTime = performance.now();

		const stepScroll = (now) => {
			const elapsed = now - startTime;
			const t = Math.min(1, elapsed / totalDurationMs);

			// Matched 1.6 power ease-out deceleration curve
			const eased = 1 - Math.pow(1 - t, 1.6);

			track.scrollLeft = startLeft + delta * eased;

			if (t < 1) {
				animFrameRef.current = requestAnimationFrame(stepScroll);
			} else {
				animFrameRef.current = null;
			}
		};

		animFrameRef.current = requestAnimationFrame(stepScroll);
	};

	return (
		<main className="min-h-screen bg-zinc-100 py-20 overflow-x-hidden">
			{/* Section Header */}
			<div className="max-w-240 mx-auto px-6 mb-10">
				<h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-900">
					Get the highlights.
				</h2>
			</div>

			{/* Horizontal Card Track */}
			<div
				ref={trackRef}
				className="flex gap-6 overflow-x-auto px-[7.5vw] pb-24"
			>
				{HIGHLIGHTS.map((item) => (
					<HighlightCard
						key={item.id}
						subtitle={item.subtitle}
						title={item.title}
						image={item.image}
						darkText={item.darkText}
						className={item.className}
					/>
				))}
			</div>

			{/* Fixed Glassmorphic Pill Controls */}
			<PillControls
				total={HIGHLIGHTS.length}
				targetIndex={currentIndex}
				onSelect={handleSelectSlide}
			/>
		</main>
	);
}
