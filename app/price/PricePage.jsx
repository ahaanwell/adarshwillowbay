/* eslint-disable react/no-unescaped-entities */
import Image from "next/image";
import DownloadActions from "@/components/DownloadActions";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";

const projectDetails = [
  ["Project Name", "Adarsh Willow Bay"],
  ["Developer", "Adarsh Developers"],
  ["Location", "Bellandur Lake Road, East Bengaluru"],
  ["Land Area", "19 Acres"],
  ["Towers", "7 Towers / 18 Blocks"],
  ["Total Units", "1,109 Units"],
  ["Configurations", "2, 3, 3.5 & 4 BHK Apartments"],
  ["Price", "₹2.07 Cr* Onwards"],
  ["Project Status", "Pre-Launch"],
];

function PricePage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Price"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Adarsh Willow Bay Price
          </h1>
          <DownloadActions/>


        </div>
      </main>
    </>
  );
}

export default PricePage;
