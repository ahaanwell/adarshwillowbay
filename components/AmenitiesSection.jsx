/* eslint-disable react/no-unescaped-entities */
import AmenitiesGrid from "./AmenitiesGrid";
import { IntLink, ExtLink } from "./SeoLinks";

export default function AmenitiesSection() {
  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="amenities-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Amenities at Adarsh Willow Bay
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800 mb-6">
  <p>
    <strong><a href="https://www.adarshswillowbay.in/amenities" className="text-primary">Adarsh Willow Bay Amenities</a></strong> are planned to offer a combination of fitness, recreation, sports, and leisure facilities for residents of all age groups. The project features a proposed 50,000 sq. ft. clubhouse with more than 40 indoor and outdoor amenities. Spread across 19 acres with approximately 80% open space, the residential community is designed to provide opportunities for relaxation, social interaction, and an active lifestyle within a landscaped residential environment.
  </p>

  <h3 className="text-xl font-bold">The Clubhouse: A 50,000-Sq-Ft Lifestyle Hub</h3>

  <p>
    The clubhouse is planned as the central recreational and social destination within Adarsh Willow Bay. With approximately 50,000 sq. ft. of dedicated space, it is expected to accommodate a variety of indoor and outdoor activities for residents.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Spacious Clubhouse</strong> – A dedicated community space planned for social gatherings, recreational activities, and resident interactions.</li>
    <li><strong>Fitness Facilities</strong> – Indoor fitness and workout facilities planned to support everyday exercise and wellness activities.</li>
    <li><strong>Indoor Recreation</strong> – Spaces planned for indoor games and leisure activities for different age groups.</li>
    <li><strong>Community Spaces</strong> – Shared areas intended for residents to organise gatherings, celebrations, and social events.</li>
    <li><strong>Outdoor Activities</strong> – Recreational facilities planned alongside the landscaped open spaces within the residential development.</li>
  </ul>

  <h3 className="text-xl font-bold">Lifestyle Experiences with 40+ Amenities</h3>

  <p>
    Adarsh Willow Bay proposes more than 40 indoor and outdoor amenities, designed to support different lifestyle preferences and everyday recreational requirements.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Active Lifestyle</strong> – Planned fitness and outdoor recreational facilities to encourage regular physical activity.</li>
    <li><strong>Relaxation Spaces</strong> – Landscaped open areas intended for residents who prefer peaceful surroundings and outdoor relaxation.</li>
    <li><strong>Family Recreation</strong> – Shared recreational spaces planned to provide opportunities for family activities and community interaction.</li>
    <li><strong>Indoor Leisure</strong> – Indoor amenity spaces within the clubhouse for hobbies, entertainment, and social activities.</li>
    <li><strong>Outdoor Living</strong> – Open spaces across the development offering opportunities to enjoy the outdoors within the residential community.</li>
  </ul>

  <h3 className="text-xl font-bold">Green Spaces and Outdoor Living</h3>

  <p>
    With approximately 80% of its 19-acre development planned as open space, Adarsh Willow Bay places considerable emphasis on outdoor areas and landscaped surroundings.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Landscaped Gardens</strong> – Green areas planned throughout the development to create a pleasant residential atmosphere.</li>
    <li><strong>Open Recreation Areas</strong> – Outdoor spaces intended for relaxation, informal gatherings, and recreational activities.</li>
    <li><strong>Community Interaction</strong> – Shared landscaped spaces that can encourage residents to spend time outdoors and connect with neighbours.</li>
    <li><strong>Nature-Oriented Environment</strong> – A proposed balance between residential buildings and open areas to create a more spacious community setting.</li>
  </ul>

  <h3 className="text-xl font-bold">Family-Friendly and Community Living</h3>

  <p>
    The proposed amenity planning is intended to address the recreational needs of residents across different age groups, making the development suitable for families with varied lifestyle requirements.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Children's Recreation</strong> – Family-oriented recreational facilities planned to provide children with opportunities for play and outdoor activities.</li>
    <li><strong>Fitness and Wellness</strong> – Shared facilities intended to support exercise and healthy everyday routines.</li>
    <li><strong>Social Gathering Spaces</strong> – Common areas planned for neighbourhood interactions, celebrations, and community activities.</li>
    <li><strong>Multi-Generational Living</strong> – A combination of indoor and outdoor facilities designed to accommodate the interests of children, adults, and senior residents.</li>
  </ul>

  <h3 className="text-xl font-bold">Safety and Modern Infrastructure</h3>

  <p>
    Along with recreational facilities, Adarsh Willow Bay is planned with residential infrastructure to support the everyday convenience and security of its residents.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Gated Community</strong> – A residential development with planned access management and security provisions.</li>
    <li><strong>Parking Infrastructure</strong> – Approximately 1,636 car parking spaces are proposed to serve the residential community.</li>
    <li><strong>Vertical Connectivity</strong> – Building infrastructure planned to support movement between the residential floors and common facilities.</li>
    <li><strong>Common-Area Management</strong> – Shared infrastructure and facilities will require regular maintenance and management for the convenience of residents.</li>
    <li><strong>Sustainable Open-Space Planning</strong> – The proposed 80% open-space allocation supports a development approach that gives considerable importance to outdoor areas.</li>
  </ul>

  <p>
    In short, <strong>Adarsh Willow Bay</strong> is planned as a residential community that brings together spacious homes, a 50,000 sq. ft. clubhouse, more than 40 indoor and outdoor amenities, and extensive open spaces. Its proposed lifestyle facilities and Bellandur location make it an upcoming residential destination for families seeking a combination of recreation, convenience, and connectivity in East Bangalore.
  </p>
</div>
        <AmenitiesGrid />
        

      </div>
    </section>
  );
}
