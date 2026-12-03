export default function HighlightCard({
	title,
	subtitle,
	image,
	alt = '',
	darkText = false,
	className = '',
}) {
	return (
		<article
			className={`relative shrink-0 w-[85vw] max-w-240 h-135 rounded-3xl overflow-hidden bg-zinc-900 select-none ${className}`}
		>
			{/* Background Media */}
			{image && (
				<img
					src={image}
					alt={alt || title}
					className="absolute inset-0 w-full h-full object-cover"
				/>
			)}

			{/* Subtle top gradient so headline text stays crisp over bright images */}
			{!darkText && image && (
				<div className="absolute inset-x-0 top-0 h-44 bg-linear-to-b from-black/50 to-transparent pointer-events-none" />
			)}

			{/* Card Copy */}
			<div
				className={`relative z-10 p-8 md:p-12 max-w-xl ${
					darkText ? 'text-zinc-900' : 'text-white'
				}`}
			>
				{subtitle && (
					<p className="text-sm font-medium uppercase tracking-wider opacity-75 mb-2">
						{subtitle}
					</p>
				)}
				<h3 className="text-2xl md:text-4xl font-semibold tracking-tight leading-tight">
					{title}
				</h3>
			</div>
		</article>
	);
}
