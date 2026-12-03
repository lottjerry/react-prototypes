import PillControls from './components/PillControls';

export default function App() {
	return (
		<main className="min-h-[250vh] w-full flex flex-col items-center bg-white">
			{/* Image keeps its natural aspect ratio and size */}
			<img
				src="/flowers.jpg"
				alt="Background preview"
				className="w-auto max-w-full h-auto"
			/>

			{/* Fixed Glassmorphism Pill */}
			<PillControls total={7} />
		</main>
	);
}
