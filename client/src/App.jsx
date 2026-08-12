import { useState, useEffect } from "react";

function App() {
  const [event_name, setName] = useState("");
  const [type, setType] = useState("");
  const [resource_person, setResourcePerson] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [registration_status, setRegistrationStatus] = useState("");

  const [campusEvents, setCampusEvents] = useState([]);
  const [editId, setEditId] = useState(null);

  const getCampusEvents = async () => {
    try {
      const response = await fetch("http://localhost:5000/campusevent");
      const data = await response.json();
      setCampusEvents(data);
    } catch (error) {
      console.log(error);
      alert("Unable to connect to server");
    }
  };

  
  const clearForm = () => {
    setName("");
    setType("");
    setResourcePerson("");
    setDate("");
    setLocation("");
    setRegistrationStatus("");
    setEditId(null);
  };

  
  const saveCampusEvent = async () => {
    if (
      !event_name ||
      !type ||
      !resource_person ||
      !date ||
      !location ||
      !registration_status
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (editId) {
        await fetch(`http://localhost:5000/campusevent/${editId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            event_name,
            type,
            resource_person,
            date,
            location,
            registration_status,
          }),
        });

        alert("Campus Event updated!");
      } else {
        await fetch("http://localhost:5000/campusevent", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            event_name,
            type,
            resource_person,
            date,
            location,
            registration_status,
          }),
        });

        alert("Campus Event added!");
      }

      clearForm();
      getCampusEvents();
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };


  const editCampusEvent = (campusEvent) => {
    setEditId(campusEvent._id);
    setName(campusEvent.event_name);
    setType(campusEvent.type);
    setResourcePerson(campusEvent.resource_person);
    setDate(campusEvent.date?.substring(0, 10));
    setLocation(campusEvent.location);
    setRegistrationStatus(campusEvent.registration_status);
  };

  
  const deleteCampusEvent = async (id) => {
    try {
      await fetch(`http://localhost:5000/campusevent/${id}`, {
        method: "DELETE",
      });

      alert("Event deleted!");
      getCampusEvents();
    } catch (error) {
      console.log(error);
      alert("Unable to delete event");
    }
  };

  useEffect(() => {
    getCampusEvents();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      <header className="bg-black text-white p-6">
        <h1 className="text-3xl font-bold text-center">
          Campus Event Management System
        </h1>
      </header>

      <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded-lg shadow-md border border-gray-300">

        <h2 className="text-xl font-bold mb-5 border-b border-gray-300 pb-3">
          {editId ? "Update Campus Event" : "Add Campus Event"}
        </h2>

        <input
          type="text"
          placeholder="Event Name"
          value={event_name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-400 p-2 mb-4 rounded bg-white focus:outline-none focus:border-black"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full border border-gray-400 p-2 mb-4 rounded bg-white focus:outline-none focus:border-black"
        >
          <option value="">Select Event Type</option>
          <option value="Workshop">Workshop</option>
          <option value="Seminar">Seminar</option>
          <option value="Hackathon">Hackathon</option>
          <option value="Masterclass">Masterclass</option>
          <option value="Conference">Conference</option>
          <option value="Competition">Competition</option>
        </select>

        <input
          type="text"
          placeholder="Resource Person"
          value={resource_person}
          onChange={(e) => setResourcePerson(e.target.value)}
          className="w-full border border-gray-400 p-2 mb-4 rounded bg-white focus:outline-none focus:border-black"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border border-gray-400 p-2 mb-4 rounded bg-white focus:outline-none focus:border-black"
        />

        <input
          type="text"
          placeholder="Venue"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full border border-gray-400 p-2 mb-4 rounded bg-white focus:outline-none focus:border-black"
        />

        <select
          value={registration_status}
          onChange={(e) => setRegistrationStatus(e.target.value)}
          className="w-full border border-gray-400 p-2 mb-4 rounded bg-white focus:outline-none focus:border-black"
        >
          <option value="">Select Registration Status</option>
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
        </select>

        <button
          onClick={saveCampusEvent}
          className="w-full bg-black text-white p-2 rounded hover:bg-gray-800"
        >
          {editId ? "Update Campus Event" : "Add Campus Event"}
        </button>

        {editId && (
          <button
            onClick={clearForm}
            className="w-full bg-gray-400 text-black p-2 rounded mt-2 hover:bg-gray-500"
          >
            Cancel
          </button>
        )}
      </div>

      <div className="max-w-4xl mx-auto mt-10 p-4">

        <h2 className="text-2xl font-bold mb-5">
          Events List
        </h2>

        {campusEvents.length === 0 ? (
          <div className="bg-white border border-gray-300 p-6 rounded text-center">
            <p className="text-gray-500">
              No events found.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">

            {campusEvents.map((campusEvent) => (
              <div
                key={campusEvent._id}
                className="bg-white p-5 rounded-lg shadow border border-gray-300"
              >

                <h3 className="text-xl font-bold">
                  {campusEvent.event_name}
                </h3>

                <div className="mt-3 text-gray-600 space-y-1">
                  <p>Type: {campusEvent.type}</p>
                  <p>
                    Resource Person: {campusEvent.resource_person}
                  </p>
                  <p>Date: {campusEvent.date?.substring(0, 10)}</p>
                  <p>Location: {campusEvent.location}</p>
                  <p>
                    Registration Status:{" "}
                    {campusEvent.registration_status}
                  </p>
                </div>

                <div className="flex gap-2 mt-5">

                  <button
                    onClick={() => editCampusEvent(campusEvent)}
                    className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-black"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteCampusEvent(campusEvent._id)}
                    className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}
      </div>

      <footer className="bg-black text-white text-center p-5 mt-10">
        <p className="font-semibold">
          Campus Event Management System
        </p>

        <p className="text-gray-500 text-sm mt-1">
          © 2026 All Rights Reserved
        </p>
      </footer>

    </div>
  );
}

export default App;