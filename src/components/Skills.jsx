import React from "react";
import { SectionWrapper } from "../hoc";

const Skills = () => {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center text-white px-6 py-20">
      <h2 className="text-5xl font-bold mb-16">Skills</h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl w-full">

        {/* Frontend */}
        <div className="bg-[#111522] p-8 rounded-2xl shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
          <h3 className="text-2xl font-semibold mb-6 text-[#8ec5ff]">
            Frontend & UI
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li>React.js</li>
            <li>Tailwind CSS</li>
            <li>Framer Motion</li>
            <li>HTML5 / CSS3</li>
            <li>JavaScript (ES6+)</li>
          </ul>
        </div>

        {/* Backend */}
        <div className="bg-[#111522] p-8 rounded-2xl shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
          <h3 className="text-2xl font-semibold mb-6 text-[#8ec5ff]">
            Backend & Cloud
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li>Node.js</li>
            <li>Express.js</li>
            <li>FastAPI</li>
            <li>Python</li>
            <li>Kafka</li>
            <li>Docker</li>
          </ul>
        </div>

        {/* AI */}
        <div className="bg-[#111522] p-8 rounded-2xl shadow-lg hover:shadow-green-500/20 transition-all duration-300">
          <h3 className="text-2xl font-semibold mb-6 text-[#8ec5ff]">
            AI & Machine Learning
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li>Python</li>
            <li>LLM</li>
            <li>Generative AI</li>
            <li>Bio-BERT</li>
            <li>Deep Learning</li>
            <li>OpenCV</li>
            <li>Scikit-learn</li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default SectionWrapper(Skills, "skills");
