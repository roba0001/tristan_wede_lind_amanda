const tourInfo = [
  {
    "date": "2023, December 6-8",
    "title": "WebTech Summit",
    "role": "Keynote Speaker",
    "location": "San Francisco, CA",
    "venue": "Moscone Center"
  },
  {
    "date": "2023, December 12",
    "title": "Workshop: Responsive Design Strategies for Modern Websites",
    "location": "Copenhagen, Denmark",
    "venue": "TBD"
  },
  {
    "date": "2024, January 15-17",
    "title": "Developer's Paradise Conference",
    "role": "Panelist",
    "location": "Miami, FL",
    "venue": "Miami Convention Center"
  },
  {
    "date": "2024, January 22-23",
    "title": "CodeCraft Workshop",
    "role": "Guest Instructor",
    "location": "New York City, NY",
    "venue": "TBD"
  },
  {
    "date": "2024, February 5-6",
    "title": "Design & Develop Summit",
    "role": "Featured Speaker",
    "location": "Austin, TX",
    "venue": "Austin Convention Center"
  },
  {
    "date": "2024, February 15",
    "title": "Workshop: Advanced JavaScript Techniques",
    "location": "Copenhagen, Denmark",
    "venue": "TBD"
  },
  {
    "date": "2024, March 10-12",
    "title": "WebMasters Expo",
    "role": "Keynote Speaker",
    "location": "Las Vegas, NV",
    "venue": "Las Vegas Convention Center"
  },
  {
    "date": "2024, March 18",
    "title": "Workshop: Mastering CSS Grid Layouts",
    "location": "Copenhagen, Denmark",
    "venue": "TBD"
  },
  {
    "date": "2024, April 5",
    "title": "Workshop: Optimizing Performance in Web Applications",
    "location": "Copenhagen, Denmark",
    "venue": "TBD"
  },
  {
    "date": "2024, April 19-20",
    "title": "Frontend Focus Conference",
    "role": "Panel Moderator",
    "location": "Seattle, WA",
    "venue": "Washington State Convention Center"
  },
  {
    "date": "2024, May 8-9",
    "title": "Developer's Summit",
    "role": "Featured Speaker",
    "location": "Chicago, IL",
    "venue": "McCormick Place"
  },
  {
    "date": "2024, May 15-16",
    "title": "WebTech Summit",
    "role": "Keynote Speaker",
    "location": "Boston, MA",
    "venue": "Hynes Convention Center"
  },
  {
    "date": "2024, June 6",
    "title": "Workshop: Building Progressive Web Apps",
    "location": "Copenhagen, Denmark",
    "venue": "Den Sorte Diamant"
  },
  {
    "date": "2024, June 20",
    "title": "Workshop: Mastering React - Best Practices and Advanced Techniques",
    "location": "Aarhus, Denmark",
    "venue": "TBD"
  }
]


const tourInfoWrapper = document.querySelector("#tour_info");
tourInfo.forEach(event => {
    const eventWrapper = document.createElement("section");

    const micAndDate = document.createElement("div");
    micAndDate.classList.add("event_header");

    const eventMicrophone = document.createElement("img");
    eventMicrophone.src = "imgs/microphone.png";
    eventMicrophone.alt = "Microphone icon";

    const date = document.createElement("p");
    date.classList.add("event_date");
    date.textContent = event.date;

    micAndDate.appendChild(eventMicrophone);
    micAndDate.appendChild(date);

    const title = document.createElement("p");
    title.classList.add("event_title");
    title.textContent = event.title;

    const locationAndVenue = document.createElement("p");
    locationAndVenue.classList.add("event_location_venue");
    locationAndVenue.textContent = `${event.location} (${event.venue})`;

    // Append everything
    eventWrapper.appendChild(micAndDate);
    eventWrapper.appendChild(title);

    if (event.role){
        const role = document.createElement("p");
        role.classList.add("event_role");
        role.textContent = event.role;
        eventWrapper.appendChild(role);
    }

    eventWrapper.appendChild(locationAndVenue);
    tourInfoWrapper.appendChild(eventWrapper);
});
