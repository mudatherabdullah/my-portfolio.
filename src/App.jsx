import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100">
      {/* 1. Header Section */}
      <nav className="flex justify-between items-center p-6 border-b border-gray-50 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <h1 className="text-xl font-black tracking-tighter text-blue-600">MUDATHER.DEV</h1>
        <div className="space-x-8 hidden md:flex font-medium text-sm">
          <a href="#projects" className="hover:text-blue-600 transition">Projects</a>
          <a href="#skills" className="hover:text-blue-600 transition">Skills</a>
          <a href="#contact" className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition shadow-lg shadow-blue-200">
            Contact Me
          </a>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <main className="max-w-5xl mx-auto px-6 py-24 text-center md:text-left md:flex md:items-center md:justify-between">
        <div className="md:w-2/3">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold mb-4 uppercase tracking-widest">
            Available for Internships
          </span>
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-[1.1] tracking-tight">
            Hi, I'm <span className="text-blue-600">Mudather</span>. <br /> 
            Front-end Developer.
          </h2>
          <p className="text-lg text-gray-500 mb-10 max-w-xl leading-relaxed">
            I build modern, high-performance web applications using <span className="text-gray-900 font-semibold">React</span> and <span className="text-gray-900 font-semibold">Tailwind CSS</span>. 
            Passionate about clean code, digital entrepreneurship, and continuous learning.
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <a href="#projects" className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition-all hover:shadow-xl">
              View My Work
            </a>
            <button className="border border-gray-200 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all">
              Download CV
            </button>
          </div>
        </div>

        {/* Space for a Profile Image or Icon */}
        <div className="hidden md:block w-1/3 mt-12 md:mt-0">
            <div className="w-64 h-64 bg-blue-100 rounded-3xl rotate-3 flex items-center justify-center border-2 border-blue-200">
                <span className="text-7xl">👨‍💻</span>
            </div>
        </div>
      </main>
      {/* 3. Projects Section */}
      <section id="projects" className="bg-gray-50 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h3 className="text-3xl font-bold mb-2">Featured Projects</h3>
              <p className="text-gray-500">A collection of my recent work and experiments.</p>
            </div>
            <div className="hidden sm:block h-1 w-24 bg-blue-600 rounded-full mb-2"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project Card 1: Peace Tech Store */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
              <div className="aspect-video bg-blue-50 flex items-center justify-center relative overflow-hidden">
                {/* هنا يمكنك وضع صورة للموقع لاحقاً */}
                <span className="text-4xl group-hover:scale-110 transition-transform">🛒</span>
                <div className="absolute inset-0 bg-blue-600/5 group-hover:bg-transparent transition-colors"></div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-xl font-bold text-gray-900">Peace Tech Store</h4>
                  <span className="text-xs font-medium px-2 py-1 bg-blue-50 text-blue-600 rounded-md">E-commerce</span>
                </div>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  A high-performance electronics store built with React and Tailwind CSS. 
                  Features real-time product filtering, a modern UI, and fully responsive design.
                </p>
                <div className="flex gap-4">
                  <a 
                    href="https://peace-tech-store.vercel.app" 
                    target="_blank" 
                    className="text-sm font-bold text-blue-600 hover:underline flex items-center gap-1"
                  >
                    Live Demo ↗
                  </a>
                  <a 
                    href="#" 
                    className="text-sm font-bold text-gray-400 hover:text-gray-900 flex items-center gap-1"
                  >
                    Source Code 📁
                  </a>
                </div>
              </div>
            </div>

            {/* Project Card 2: Placeholder for your next big thing */}
            <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-8 text-center opacity-60">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <span className="text-xl">+</span>
              </div>
              <h4 className="font-bold text-gray-900">Next Project Loading...</h4>
              <p className="text-sm text-gray-500 mt-2">Working on something amazing!</p>
            </div>
          </div>
        </div>
      </section>
      {/* 4. Skills Section */}
      <section id="skills" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4">Technical Toolbox</h3>
            <p className="text-gray-500 max-w-xl mx-auto">
              The technologies and tools I use to bring digital ideas to life.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {/* Skill Tags */}
            {[
              { name: 'React', color: 'bg-blue-50 text-blue-700' },
              { name: 'JavaScript (ES6+)', color: 'bg-yellow-50 text-yellow-700' },
              { name: 'Tailwind CSS', color: 'bg-cyan-50 text-cyan-700' },
              { name: 'HTML5 & CSS3', color: 'bg-orange-50 text-orange-700' },
              { name: 'Git & GitHub', color: 'bg-gray-100 text-gray-700' },
              { name: 'Vite', color: 'bg-purple-50 text-purple-700' },
              { name: 'Responsive Design', color: 'bg-green-50 text-green-700' },
              { name: 'Mandarin Chinese (Learning)', color: 'bg-red-50 text-red-700' }
            ].map((skill, index) => (
              <div 
                key={index} 
                className={`${skill.color} px-6 py-3 rounded-2xl font-bold text-sm border border-transparent hover:border-current transition-all cursor-default`}
              >
                {skill.name}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* 5. Footer / Contact Area */}
      <footer id="contact" className="py-12 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-sm mb-4">
          © {new Date().getFullYear()} Mudather. Built with React & Tailwind.
        </p>
        <div className="flex justify-center gap-6 text-gray-600">
          <a href="#" className="hover:text-blue-600 transition">GitHub</a>
          <a href="#" className="hover:text-blue-600 transition">LinkedIn</a>
          <a href="mailto:your-email@example.com" className="hover:text-blue-600 transition">Email</a>
        </div>
      </footer>
    </div>
  );
}

export default App;