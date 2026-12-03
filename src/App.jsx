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

	const handleSelectSlide = (idx) => {
		setCurrentIndex(idx);

		const track = trackRef.current;
		const card = track?.children[idx];
		if (track && card) {
			// Center the selected card in the viewport
			const offset =
				card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
			track.scrollTo({ left: offset, behavior: 'smooth' });
		}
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
				className="flex gap-6 overflow-x-auto px-[7.5vw] pb-24 no-scrollbar"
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
