/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";

export default function AboutDeveloperSection() {
  return (
    <section
      id="about-developer"
      aria-labelledby="about-developer-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="about-developer-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
            About the Developer – Adarsh Developers
        </h2>
        <div className="w-full h-px bg-gray-200 mb-6" />
        
<div className="space-y-6 text-gray-800">
  <Image
                src="/images/adarsh-group.webp"
                width={1000}
                height={664}
                className="w-full lg:w-1/2 m-auto mb-6"
                alt="Adarsh Group"
                title="Adarsh Group"
                loading="lazy"
              />
  <p>
    <a href="https://www.adarshdevelopers.com/" target="_blank" rel="noopener noreferrer" className="text-primary"><b>Adarsh Group</b></a>, also known as Adarsh Developers, is a Bangalore-based real estate development company established in 1988 under the leadership of <strong>B.M. Jayeshankar</strong> and <strong>B.M. Karunesh</strong>. Over the years, the group has developed residential communities, premium apartments, independent villas, commercial properties and hospitality projects across Bangalore.
  </p>

  <p>
    The company has built its portfolio around residential and mixed-use developments, with projects such as <strong>Adarsh Palm Meadows</strong>, <strong>Adarsh Palm Retreat</strong> and <strong>Adarsh Artezia</strong> among its recognised developments. Its residential portfolio includes apartments, luxury villas and gated communities in several parts of the city.
  </p>

  <p>
    Adarsh Group's development activities cover different stages of the real estate lifecycle, from land acquisition and project planning to design, construction and delivery. The company states that it has completed more than 33 landmark projects and is managing over 21 ongoing projects, reflecting its continued presence in Bangalore's property market.
  </p>

  <p>
    For homebuyers considering Adarsh Willow Bay in Bellandur, the developer's background and completed portfolio offer useful context when evaluating the proposed residential development. Buyers should also independently review the project's legal approvals, specifications, construction schedule and contractual commitments.
  </p>

  <h3 className="text-xl font-bold">Adarsh Group – Company Profile</h3>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-2 text-left">Attribute</th>
          <th className="border border-gray-300 px-4 py-2 text-left">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Company Name</td>
          <td className="border border-gray-300 px-4 py-2">Adarsh Group / Adarsh Developers</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Founder</td>
          <td className="border border-gray-300 px-4 py-2">B.M. Jayeshankar</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Co-Founder</td>
          <td className="border border-gray-300 px-4 py-2">B.M. Karunesh</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Established</td>
          <td className="border border-gray-300 px-4 py-2">1988</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Headquarters</td>
          <td className="border border-gray-300 px-4 py-2">Langford Gardens, Richmond Town, Bengaluru, Karnataka</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Primary Business</td>
          <td className="border border-gray-300 px-4 py-2">Real Estate Development</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Areas of Specialisation</td>
          <td className="border border-gray-300 px-4 py-2">Residential Apartments, Villas, Commercial Developments and Hospitality</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Completed Projects</td>
          <td className="border border-gray-300 px-4 py-2">33+ landmark projects, as stated by the developer</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Ongoing Projects</td>
          <td className="border border-gray-300 px-4 py-2">21+ projects, as stated by the developer</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Notable Developments</td>
          <td className="border border-gray-300 px-4 py-2">Adarsh Palm Meadows, Adarsh Palm Retreat and Adarsh Artezia</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Official Website</td>
          <td className="border border-gray-300 px-4 py-2">
            <a href="http://www.adarshdevelopers.com" target="_blank" rel="noopener noreferrer">www.adarshdevelopers.com</a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>



      </div>
    </section>
  );
}
