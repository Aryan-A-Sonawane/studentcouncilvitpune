export default function Team() {
  const teamMembers = [
    {
      name: "Alex Johnson",
      position: "President",
      year: "Senior",
      bio: "Leading the council with passion and dedication to student success."
    },
    {
      name: "Sarah Martinez",
      position: "Vice President",
      year: "Junior",
      bio: "Supporting initiatives and coordinating council activities."
    },
    {
      name: "Michael Chen",
      position: "Treasurer",
      year: "Junior",
      bio: "Managing finances and ensuring responsible budget allocation."
    },
    {
      name: "Emily Davis",
      position: "Secretary",
      year: "Sophomore",
      bio: "Keeping records and maintaining communication channels."
    },
    {
      name: "James Wilson",
      position: "Events Coordinator",
      year: "Junior",
      bio: "Planning and executing memorable campus events."
    },
    {
      name: "Olivia Brown",
      position: "Communications Director",
      year: "Sophomore",
      bio: "Managing social media and student outreach."
    }
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-4">Our Team</h1>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Meet the dedicated students working to represent your interests and improve campus life.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-1">{member.name}</h3>
              <p className="text-blue-600 font-semibold mb-1">{member.position}</p>
              <p className="text-gray-500 text-sm mb-3">{member.year}</p>
              <p className="text-gray-600">{member.bio}</p>
            </div>
          ))}
        </div>

        {/* Join the Team Section */}
        <div className="mt-16 bg-blue-50 rounded-lg p-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
            <p className="text-gray-600 mb-6">
              Interested in becoming a part of the Student Council? We hold elections each semester 
              and are always looking for passionate students who want to make a difference.
            </p>
            <div className="space-x-4">
              <a 
                href="/about" 
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Learn More
              </a>
              <a 
                href="/contact" 
                className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
