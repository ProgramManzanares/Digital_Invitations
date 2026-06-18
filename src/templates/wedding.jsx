import Hero from "../components/Hero";
import Countdown from "../components/Countdown";
import EventInfo from "../components/EventInfo";
import Gallery from "../components/Gallery";
import RSVP from "../components/RSVP";
import Itinerary from "../components/Itinerary";
import Dresscode from "../components/Dresscode";
import TimeCapsule from "../components/TimeCapsule";
import Registry from "../components/Registry";
export default function Wedding() {
  return (
    <>
      <Hero />
      <Countdown />
      <Gallery />
      <EventInfo />
      <Itinerary />
      <Dresscode />
      <RSVP />
      <Registry />
      <TimeCapsule />
    </>
  );
}