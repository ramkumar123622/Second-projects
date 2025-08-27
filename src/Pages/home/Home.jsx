import About from "../about/About";
import Contact from "../contact/Contact";
import Project from "../project/Project";
import DisplaySection from "./DisplaySection";
export default function Home() {
  return (
    <div className="">
      <DisplaySection />
      <Project />
      <About />
      <Contact />
    </div>
  );
}
