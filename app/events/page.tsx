export default function Events() {
  const upcomingEvents = [
    {
      title: "Welcome Week",
      date: "September 1-7, 2026",
      description: "Join us for a week of activities to welcome new and returning students.",
      location: "Various Locations"
    },
    {
      title: "Fall Festival",
      date: "October 15, 2026",
      description: "Celebrate autumn with food, music, and fun activities for all students.",
      location: "Main Quad"
    },
    {
      title: "Career Fair",
      date: "November 10, 2026",
      description: "Meet with employers and explore internship and job opportunities.",
      location: "Student Center"
    }
  ];

  const pastEvents = [
    {
      title: "Spring Concert",
      date: "April 20, 2026",
      description: "An amazing evening of live music featuring student performers."
    },
    {
      title: "Community Service Day",
      date: "March 15, 2026",
      description: "Students volunteered at local organizations to give back to the community."
    }
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-4">Events</h1>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Stay connected with everything happening on campus. From social events to professional 
          development opportunities, there&apos;s something for everyone!
        </p>

        {/* Upcoming Events */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Upcoming Events</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                <p className="text-blue-600 font-semibold mb-2">{event.date}</p>
                <p className="text-gray-600 mb-3">{event.description}</p>
                <p className="text-sm text-gray-500">
                  <span className="font-semibold">Location:</span> {event.location}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Past Events */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Past Events</h2>
          <div className="space-y-6">
            {pastEvents.map((event, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                <p className="text-gray-600 mb-2">{event.date}</p>
                <p className="text-gray-700">{event.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Have an Event Idea?</h2>
          <p className="text-lg mb-6">
            We&apos;d love to hear your suggestions for future events and activities!
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Submit Your Idea
          </a>
        </div>
      </div>
    </div>
  );
}
