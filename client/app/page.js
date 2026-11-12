
import SearchBar from "./components/SearchBar";
import TodaysDeals from "./components/TodaysDeals";

export const metadata = {
  title: 'PeakCheap - Compare Prices & Find Cheapest Deals Online',
  descripiton: 'Discover today\'s best cheap deals from eBay and AliExpress. Fresh deals every day - phones, watches, fashion, tech and more, 100% free!',
}


export default function Home() {
  return (
    <main>
    <SearchBar />
    <TodaysDeals />
      {/* <h1>Welcome to PeakCheap!</h1> */}
    </main>
  );
}
