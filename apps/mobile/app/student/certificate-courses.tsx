import { CategoryListing } from "@/components/category-listing";
import { LISTINGS } from "@/listings";

export default function ListingScreen() {
  const config = LISTINGS["/student/certificate-courses"];
  return <CategoryListing {...config} />;
}
