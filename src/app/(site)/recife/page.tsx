import { CityPage, cityMetadata } from "@/features/home/city-page";

export const metadata = cityMetadata("recife");

export default function Page() {
  return <CityPage id="recife" />;
}
