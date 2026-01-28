export default function Home() {
  return (
    <main className="bg-black text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-black/60 backdrop-blur border-b border-zinc-800 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-semibold">Rithvika Shekar</h1>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#skills" className="hover:text-white">Skills</a>
            <a
  href="/resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-white"
>
  Resume
</a>

          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="min-h-screen pt-32 flex items-center justify-center px-6 text-center">
        <div className="max-w-4xl">
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-8">
            Rithvika Shekar
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
            Biomedical Engineering Student building practical healthcare and
            assistive devices using embedded systems and sensors.
          </p>

          <div className="mt-12 flex justify-center gap-6">
            <a
              href="#projects"
              className="px-6 py-3 border border-gray-600 rounded-full hover:bg-white hover:text-black transition"
            >
              View Projects
            </a>

            <a
             href="/resume.pdf"
target="_blank"
rel="noopener noreferrer"
className="px-6 py-3 bg-white text-black rounded-full hover:opacity-80 transition"

            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="mt-24 py-24 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">About Me</h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          I am a Biomedical Engineering undergraduate at SRM Institute of Science and Technology
          with hands-on experience in building wearable and biosensor-based healthcare devices.
          My work focuses on integrating sensors, microcontrollers, and software to monitor
          physiological signals and develop practical assistive solutions.
        </p>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="mt-24 py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Projects</h2>

        <div className="grid md:grid-cols-2 gap-12">

          <div className="p-8 rounded-2xl bg-zinc-900/60 backdrop-blur border border-zinc-800 hover:border-white/40 hover:scale-[1.02] transition-all duration-300">
            <h3 className="text-2xl font-semibold mb-4">
              Personalized AI Wearable for Autism Spectrum Disorder
            </h3>
            <p className="text-gray-400 leading-relaxed">
              A multimodal wearable system built using ESP32 integrating PPG, GSR,
              MPU6050 and temperature sensors to monitor emotional and physiological
              states. Implemented HRV extraction, signal preprocessing, and a Random
              Forest classifier achieving 87.5% accuracy with real-time adaptive
              intervention logic.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-zinc-900/60 backdrop-blur border border-zinc-800 hover:border-white/40 hover:scale-[1.02] transition-all duration-300">
            <h3 className="text-2xl font-semibold mb-4">
              Stress Monitoring Device using GSR Sensor
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Developed a stress monitoring prototype using GSR sensor and ESP32 to
              capture skin conductance variations and analyze trends to identify
              stress levels in real time.
            </p>
          </div>

        </div>
      </section>
            {/* EDUCATION SECTION */}
      <section className="mt-24 py-24 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Education</h2>

        <div className="p-8 rounded-2xl bg-zinc-900/60 backdrop-blur border border-zinc-800">
          <h3 className="text-2xl font-semibold mb-2">
            B.Tech Biomedical Engineering
          </h3>
          <p className="text-gray-400">
            SRM Institute of Science and Technology, Kattankulathur
          </p>
          <p className="text-white text-xl mt-4 font-semibold">
            CGPA: 9.595 / 10
          </p>
        </div>
      </section>

                {/* INTERNSHIPS SECTION */}
      <section className="mt-24 py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Internships</h2>

        <div className="space-y-12">

          <div className="p-8 rounded-2xl bg-zinc-900/60 backdrop-blur border border-zinc-800">
            <h3 className="text-2xl font-semibold">Harvey Biomedical — Intern</h3>
            <p className="text-gray-500 mb-3">Jun 2025 – Jul 2025</p>
            <p className="text-gray-400 leading-relaxed">
              Gained hands-on exposure to biomedical equipment and observed servicing
              and working principles of various medical devices used in hospitals.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-zinc-900/60 backdrop-blur border border-zinc-800">
            <h3 className="text-2xl font-semibold">SRM Global Internship</h3>
            <p className="text-gray-500 mb-3">Aug 2025 – Sep 2025</p>
            <p className="text-gray-400 leading-relaxed">
              Observed healthcare systems and studied different medical technologies
              and workflows used in hospital environments.
            </p>
          </div>

        </div>
      </section>
      {/* EXPERIENCE SECTION */}
      <section className="mt-24 py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Experience & Leadership</h2>

        <div className="space-y-12">

          <div className="p-8 rounded-2xl bg-zinc-900/60 backdrop-blur border border-zinc-800">
            <h3 className="text-2xl font-semibold">Healthcare Advisor — ARL Student Club</h3>
            <p className="text-gray-500 mb-3">Sep 2024 – Present</p>
            <p className="text-gray-400 leading-relaxed">
              Collaborate on healthcare technology projects, mentor juniors, and contribute
              to organizing workshops, hackathons, and interdisciplinary initiatives.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-zinc-900/60 backdrop-blur border border-zinc-800">
            <h3 className="text-2xl font-semibold">Event Management Head — Youth United Festival</h3>
            <p className="text-gray-500 mb-3">Feb 2025 – Mar 2025</p>
            <p className="text-gray-400 leading-relaxed">
              Led planning and execution of multi-college events, managed logistics,
              coordinated teams, and ensured smooth operations.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-zinc-900/60 backdrop-blur border border-zinc-800">
            <h3 className="text-2xl font-semibold">Public Relations Volunteer — Aarush, SRMIST</h3>
            <p className="text-gray-500 mb-3">Sep 2023 – Aug 2024</p>
            <p className="text-gray-400 leading-relaxed">
              Worked with the PR team for student outreach, promotions, communication planning,
              and event coordination.
            </p>
          </div>

        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="mt-24 py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Technical Skills</h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">

          <div className="p-6 rounded-xl bg-zinc-900/60 backdrop-blur border border-zinc-800">
            <h3 className="text-xl font-semibold mb-3">Hardware</h3>
            <p className="text-gray-400">
              ESP32, PPG Sensor, GSR Sensor, MPU6050, Biomedical Sensors
            </p>
          </div>

          <div className="p-6 rounded-xl bg-zinc-900/60 backdrop-blur border border-zinc-800">
            <h3 className="text-xl font-semibold mb-3">Tools</h3>
            <p className="text-gray-400">
              Arduino IDE, EasyEDA, MATLAB, Wokwi
            </p>
          </div>

          <div className="p-6 rounded-xl bg-zinc-900/60 backdrop-blur border border-zinc-800">
            <h3 className="text-xl font-semibold mb-3">Concepts</h3>
            <p className="text-gray-400">
              Signal Processing, HRV Analysis, Sensor Integration
            </p>
          </div>

        </div>
      </section>
      {/* CONTACT FOOTER */}
      <footer className="mt-24 py-16 border-t border-zinc-800 text-center text-gray-400">
        <p className="mb-4">Get in touch</p>
        <div className="flex justify-center gap-8">
          <a href="mailto:rithvikashekar@gmail.com" className="hover:text-white">Email</a>
          <a href="https://www.linkedin.com/in/rithvika-shekar21" target="_blank" className="hover:text-white">LinkedIn</a>
          <a href="https://github.com/rithvikashekar21" target="_blank" className="hover:text-white">GitHub</a>
        </div>
      </footer>
s
    </main>
  );
}
