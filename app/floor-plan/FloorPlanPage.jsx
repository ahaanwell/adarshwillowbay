/* eslint-disable react/no-unescaped-entities */
import DownloadActions from "@/components/DownloadActions";
import FloorPlanCards from "@/components/FloorPlanCards";
import PageHero from "@/components/PageHero";
import { ExtLink, IntLink } from "@/components/SeoLinks";

function FloorPlanPage() {
  return (
    <>
      <main className="w-full bg-white px-4 md:px-0">
        <div>
          <PageHero title={"Floor Plan"} />
        </div>
        <div className="max-w-5xl mx-auto py-10">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            Adarsh Willow Bay Floor Plan
          </h1>
          <div className="w-full h-px bg-gray-200 mb-6" />
          <DownloadActions/>

        </div>
      </main>
    </>
  );
}

export default FloorPlanPage;
