import ExploreFilters from "@/components/explore/ExploreFilters";
import ExploreList from "@/components/explore/ExploreList";
import Container from "@/components/ui/Container";

export default function Explore() {
  return (
    <>
      <section>
        <Container className="grid grid-cols-[4fr_8fr]">
          <ExploreFilters />
          <ExploreList />
        </Container>
      </section>
    </>
  );
}
