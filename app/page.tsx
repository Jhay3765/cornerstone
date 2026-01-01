import InfoBar from "./components/InfoBar";
import NavBar from "./components/NavBar";
import HeroRotator from "./components/Hero";
import Section from "./components/Section";
import UpcomingEvents from "./components/UpcomingEvents";

export default function page() {
  return (
    <div className="text-zinc-900">
      <InfoBar />
      <NavBar />
      <HeroRotator />
      <Section />
      <UpcomingEvents />
    </div>
  );
}
