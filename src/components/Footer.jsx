export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-10">
      <div className="border-t border-white/10 pt-6 text-sand/50 text-sm flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
        <div>© {new Date().getFullYear()} Mostafa Fahmy</div>
        <div className="text-sand/50">Moss Olive • Desert Clay • Built with React + Tailwind</div>
      </div>
    </footer>
  );
}