import { memo } from "react";

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">About Us</h1>
        <p className="text-xl text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta
          doloremque odit quam provident voluptatem accusantium nulla ipsa,
          molestiae, unde ullam a consectetur nisi eum suscipit aspernatur dolor
          asperiores impedit. Totam ipsum amet ducimus doloremque quae et
          dignissimos obcaecati enim dolorem soluta quod, aspernatur eum. Libero
          distinctio necessitatibus quam repellendus placeat.
        </p>
        <div className="prose prose-lg mx-auto mt-7">
          <div className="bg-white rounded-lg shadow-sm border p-8 mb-8 border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Our Story
            </h2>
            <p className="text-gray-600 mb-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
              culpa, mollitia molestias quaerat necessitatibus nemo iste! Vero
              quis esse autem qui earum. Illo necessitatibus odit incidunt at
              eos consequatur repellendus maxime praesentium, omnis ipsum quia
              eum natus, voluptate hic provident.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-sm border p-6 border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Our Mission
            </h3>
            <p className="text-gray-600">
              To make web development simple, accessible, and enjoyable for
              developers of all skill levels while creating amazing user
              experiences.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6 border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Our Vision
            </h3>
            <p className="text-gray-600">
              A world where anyone can create beautiful, functional websites
              without getting overwhelmed by complex tools and frameworks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
