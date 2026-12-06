import { CategoryListing } from "@/components/category-listing";
import { LISTINGS } from "@/listings";

export default function ListingScreen() {
  const config = LISTINGS["/volunteer/donation-drives"];
  return <CategoryListing {...config} />;
}
