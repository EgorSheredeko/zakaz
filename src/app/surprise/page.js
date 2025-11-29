import AnimatedSection from "../components/AnimatedSection";

export default function Home() {
  return (
    <main
      className="relative w-full overflow-x-hidden flex items-center justify-center px-6"
      style={{ scrollBehavior: "smooth", minHeight: "100vh" }}
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/background-placeholder.jpg"
          alt="Background texture"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      {/* MAIN CONTAINER */}
      <AnimatedSection>
        <section
          className="max-w-3xl text-center p-8 rounded-3xl shadow-xl backdrop-blur-lg bg-white/20"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-pink-700 drop-shadow">
            Скорейшего выздоровления, мой стильный и милый броу ❤️
          </h1>

          <p className="text-lg md:text-xl opacity-80 leading-relaxed text-white drop-shadow">
           
          </p>
        </section>
      </AnimatedSection>
    </main>
  );
}
