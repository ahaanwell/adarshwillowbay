/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";
import EMICalculator from "./Emicalculator";
import DownloadCostSheetActions from "./DownloadCostSheetActions";
import Image from "next/image";

const priceData = [
  { type: "2 BHK", size: "1,150–1,350 sq. ft.", price: "₹2.07 Cr* Onwards" },
  { type: "3 BHK", size: "1,600–1,950 sq. ft.", price: "₹2.88 Cr* Onwards" },
  { type: "3.5 BHK", size: "2,100–2,600 sq. ft.", price: "₹3.78 Cr* Onwards" },
  { type: "4 BHK", size: "2,800–4,000 sq. ft.", price: "₹5.04 Cr* Onwards" },
];

export default function PriceListSection() {

  return (
    <section
      id="price-table"
      aria-labelledby="price-list-heading"
      className="w-full bg-white pt-14"
    >
      <div className="max-w-5xl mx-auto">

        <h2
          id="price-list-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Apartment Types and Price
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800">
  <p>
    The <strong><a href="https://www.adarshswillowbay.in/price" className="text-primary">Adarsh Willow Bay Price</a></strong> ranges from ₹2.07 Crores to ₹5.04 Crores. The price for 2 BHK apartments starts at ₹2.07 Cr. The price for 3 BHK apartments starts at ₹2.88 Cr. The price for 3.5 BHK apartments starts at ₹3.78 Cr, while 4 BHK apartments start at ₹5.04 Cr. The final cost depends on the selected apartment size, floor level, tower location, and applicable additional charges.
  </p>
</div>
        <div className="flex flex-col lg:flex-row gap-0 mt-6">

          <div className="flex-1 overflow-x-auto">
            <table
              className="w-full text-sm md:text-base"
              role="table"
              aria-label="Apartment types and pricing"
            >
              <thead>
                <tr className="border bg-primary text-white border-gray-200">
                  <th className="py-1 px-2 font-bold text-center w-1/4">Unit Type</th>
                  <th className="py-1 px-2 font-bold text-center w-1/3">Size</th>
                  <th className="py-1 px-2 font-bold text-center w-1/3">Price</th>
                </tr>
              </thead>
              <tbody>
                {priceData.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-300 hover:bg-gray-50 transition"
                  >
                    <td className="py-2 px-2 text-center text-black">{row.type}</td>
                    <td className="py-2 px-2 text-center text-black">{row.size}</td>
                    <td className="py-2 px-2 text-center font-medium text-primary">
                      {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 md:px-0">
            <Image
              className="w-full backdrop-blur-sm"
              loading="lazy"
              src="/images/costing-details.webp" 
              alt="Adarsh Willow Bay cost sheet and price details" 
              title="Adarsh Willow Bay cost sheet and price details"
              width={320} height={174}
              
               />
            <DownloadCostSheetActions />
          </div>

        </div>

        <div className="mt-8 space-y-4">
          <h3 className="text-xl font-bold">
            Adarsh Willow Bay – Expected EOI Amount
          </h3>
          <p>
            The expected Expression of Interest (EOI) amount varies by apartment
            configuration. Buyers should confirm the final EOI amount, refund
            terms and booking conditions directly with the authorised sales team
            before making a payment.
          </p>
          <div className="overflow-x-auto">
            <table
              className="w-full text-sm md:text-base"
              role="table"
              aria-label="Expected EOI amount by apartment type"
            >
              <thead>
                <tr className="border bg-primary text-white border-gray-200">
                  <th className="px-2 py-1 text-center font-bold">Unit Type</th>
                  <th className="px-2 py-1 text-center font-bold">
                    Expected EOI Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-300 hover:bg-gray-50 transition">
                  <td className="px-2 py-2 text-center text-black">2 BHK</td>
                  <td className="px-2 py-2 text-center font-medium text-primary">
                    ₹2–5 Lakhs
                  </td>
                </tr>
                <tr className="border-b border-gray-300 hover:bg-gray-50 transition">
                  <td className="px-2 py-2 text-center text-black">3 BHK</td>
                  <td className="px-2 py-2 text-center font-medium text-primary">
                    ₹3–8 Lakhs
                  </td>
                </tr>
                <tr className="border-b border-gray-300 hover:bg-gray-50 transition">
                  <td className="px-2 py-2 text-center text-black">3.5 BHK</td>
                  <td className="px-2 py-2 text-center font-medium text-primary">
                    ₹5–10 Lakhs
                  </td>
                </tr>
                <tr className="border-b border-gray-300 hover:bg-gray-50 transition">
                  <td className="px-2 py-2 text-center text-black">4 BHK</td>
                  <td className="px-2 py-2 text-center font-medium text-primary">
                    ₹10–15 Lakhs
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6 text-gray-800 mt-6">
  <p>
    <em>Note: Prices are indicative and subject to change. The final apartment cost may vary depending on the selected unit, floor level, tower location, preferential location charges (PLC), parking, applicable taxes, and other statutory charges. The confirmed price will be provided in the official cost sheet at the time of booking.</em>
  </p>

  <h3 className="text-xl font-bold">Payment Plan, Maintenance Charges and Cost Sheet Details</h3>

  <p>
    The <b><a href="https://www.adarshswillowbay.in/payment-plan" className="text-primary">Adarsh Willow Bay payment plan</a></b> and construction-linked payment schedule are yet to be officially confirmed. Buyers should obtain the latest payment structure from the developer or authorised sales team before making a booking. The payment schedule may be structured around booking confirmation, agreement execution, construction progress, and <b><a href="https://www.adarshswillowbay.in/possession-date" className="text-primary">possession</a></b> milestones.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse text-left">
      <thead>
        <tr>
          <th className="border border-gray-300 px-4 py-3 font-bold">Payment Stage</th>
          <th className="border border-gray-300 px-4 py-3 font-bold">Payment Details</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Booking Amount</strong></td>
          <td className="border border-gray-300 px-4 py-3">To be confirmed</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Agreement of Sale</strong></td>
          <td className="border border-gray-300 px-4 py-3">As per the developer's payment schedule</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Construction Milestones</strong></td>
          <td className="border border-gray-300 px-4 py-3">To be confirmed</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Final Payment</strong></td>
          <td className="border border-gray-300 px-4 py-3">As per the possession and handover schedule</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-3"><strong>Total Payment</strong></td>
          <td className="border border-gray-300 px-4 py-3">100% of the agreed apartment cost</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    The <strong>Adarsh Willow Bay Cost Sheet</strong> will provide a detailed break-up of the apartment price, including the base price, applicable taxes, car parking, clubhouse charges, infrastructure charges, maintenance deposits, and other additional costs wherever applicable.
  </p>

  <p>
    <strong>Adarsh Willow Bay Maintenance Charges</strong> are yet to be officially announced. The maintenance amount will depend on the final association management structure, common facilities, clubhouse operations, security, housekeeping, and other community maintenance requirements.
  </p>

  <p>
    <strong>Advance Maintenance Payment:</strong> The advance maintenance amount and payment period have not yet been confirmed. Buyers should check the official cost sheet and sale agreement for details of the initial maintenance deposit, payment frequency, and applicable maintenance charges before taking possession.
  </p>

  <h3 className="text-xl font-bold">What do the Maintenance Fees Cover?</h3>

  <p>
    The maintenance fund is generally used to manage and maintain shared facilities and common infrastructure within the residential community. These may include:
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Amenities:</strong> Upkeep of the 50,000 sq. ft. clubhouse, indoor and outdoor amenities, landscaped gardens, and recreational spaces.</li>
    <li><strong>Security:</strong> Common-area surveillance, security personnel, access control, and safety management.</li>
    <li><strong>Services:</strong> Maintenance of lifts, common-area lighting, water supply systems, power backup, and other shared utilities.</li>
    <li><strong>Housekeeping:</strong> Cleaning of common corridors, lobbies, landscaped areas, internal roads, and shared facilities.</li>
    <li><strong>Infrastructure:</strong> Regular maintenance of building services, parking areas, and common infrastructure.</li>
  </ul>

  <h3 className="text-xl font-bold">Taxes &amp; Charges</h3>

  <p>
    Apart from the base apartment price, buyers should account for applicable government taxes, statutory fees, and additional project charges when calculating the total purchase cost. These charges depend on the apartment value, construction status, applicable government regulations, and the final sale agreement.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>GST:</strong> Applicable GST may be charged on under-construction residential apartments at the prevailing government rate, subject to the applicable rules and project classification. GST is generally not applicable to completed apartments sold after receipt of the Occupancy Certificate.</li>
    <li><strong>Stamp Duty:</strong> Paid to the Karnataka government at the time of property registration. The applicable amount depends on the property value and prevailing stamp duty regulations.</li>
    <li><strong>Registration Fee:</strong> Paid to the relevant sub-registrar office for registering the Sale Deed in the buyer's name.</li>
    <li><strong>Property Tax:</strong> Annual property tax is payable to the applicable local authority after the property becomes assessable under the relevant municipal rules.</li>
    <li><strong>Other Charges:</strong> Buyers should also account for applicable car parking charges, maintenance deposits, utility connections, clubhouse charges, and other disclosed project-related costs.</li>
  </ul>

  <p>
    For the latest applicable rates, see our guide on <strong>Stamp Duty &amp; Registration Charges in Karnataka 2026</strong>.
  </p>
</div>
      </div>
    </section>
  );
}