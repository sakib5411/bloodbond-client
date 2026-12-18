import { SearchPanel } from "@/components/search/search-panel";

export const metadata = { title: "Search donors — BloodBond" };

export default function SearchPage() {
  return (
    <div>
      <section className="border-b border-ink-200/60 bg-white">
        <div className="container-page py-14">
          <p className="eyebrow">Donor directory</p>
          <h1 className="h1 max-w-2xl">Find a donor near you</h1>
          <p className="mt-5 max-w-2xl text-ink-600">
            Match by blood group, district and upazila. Results appear only after you search.
          </p>
        </div>
      </section>
      <section className="container-page py-12">
        <SearchPanel />
      </section>
    </div>
  );
}
