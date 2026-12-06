import { CategoryListing } from "@/components/category-listing";
import { LISTINGS } from "@/listings";

export default function ListingScreen() {
  const config = LISTINGS["/student/institutions"];
  return <CategoryListing {...config} />;
}
