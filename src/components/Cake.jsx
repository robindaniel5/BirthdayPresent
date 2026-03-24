import confetti from "canvas-confetti";

export default function Cake({ next }) {

    const celebrate = () => {
        // Using relative path for GitHub Pages compatibility
        const audio = new Audio("music/Soniyo.mp3");




















        audio.loop = true;
        audio.play().catch(err => console.log("Audio play failed:", err));

        window.bgMusic = audio;

        confetti({
            particleCount: 300,
            spread: 120,
            origin: { y: 0.6 }
        });

        setTimeout(next, 2000);
    };

    return (
        <div className="text-center space-y-8">

            <div className="text-7xl">🎂</div>

            <h2 className="text-2xl font-semibold">
                Click to cut the cake!
            </h2>

            <button
                onClick={celebrate}
                className="px-6 py-3 bg-pink-500 text-white rounded-xl"
            >
                Cut the Cake
            </button>

        </div>
    );
}