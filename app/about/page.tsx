export default function About() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-8">About Us</h1>
        
        <div className="max-w-3xl mx-auto">
          <p className="text-xl text-gray-600 mb-6">
            The Student Council is the official voice of the student body, dedicated to enhancing 
            the college experience for all students through leadership, advocacy, and service.
          </p>

          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-6">What We Do</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">Student Representation</h3>
                <p className="text-gray-600">
                  We serve as the bridge between students and administration, ensuring your concerns 
                  and ideas are heard at the highest levels of decision-making.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Event Organization</h3>
                <p className="text-gray-600">
                  From social gatherings to professional development workshops, we organize events 
                  that bring the campus community together and enrich student life.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Campus Improvement</h3>
                <p className="text-gray-600">
                  We work on initiatives to improve facilities, services, and policies that directly 
                  impact your day-to-day college experience.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Student Support</h3>
                <p className="text-gray-600">
                  We provide resources, guidance, and support to help students navigate academic 
                  and personal challenges throughout their college journey.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-6">Our Values</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Integrity and transparency in all our actions</li>
              <li>Inclusivity and respect for diverse perspectives</li>
              <li>Accountability to the students we serve</li>
              <li>Innovation in addressing campus challenges</li>
              <li>Collaboration with all stakeholders</li>
            </ul>
          </div>

          <div className="mt-12 bg-blue-50 p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Get Involved</h2>
            <p className="text-gray-600 mb-4">
              Interested in joining the Student Council or contributing to our initiatives? 
              We welcome passionate students who want to make a difference!
            </p>
            <a 
              href="/contact" 
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
