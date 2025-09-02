// File: client/src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-[#726bff] text-white py-10 mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        <div>
          <h3 className="text-xl font-semibold mb-3">Campus Connect</h3>
          <p className="text-sm text-white/80">
            Empowering institutions with seamless academic and placement management.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href="#home" className="hover:underline">Home</a></li>
            <li><a href="#about" className="hover:underline">About</a></li>
            <li><a href="#contact" className="hover:underline">Contact</a></li>
            <li><a href="#review" className="hover:underline">Reviews</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-2">Quote</h4>
          <p className="italic text-sm text-white/80">
            “The roots of education are bitter, but the fruit is sweet.” — Aristotle
          </p>
        </div>
      </div>

      <div className="text-center mt-8 text-xs text-white/70 pt-4 border-t border-white/20">
        © {new Date().getFullYear()} Campus Connect. All rights reserved.
      </div>
    </footer>
  );
}
