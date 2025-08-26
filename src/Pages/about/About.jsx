import AboutImage from "./AboutImage";

export default function About() {
  return (
    <div className=" px-10 my-15">
      <h1 className="text-2xl">About</h1>
      <hr className="  my-5 border-gray-200" />
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Excepteur sint occaecat cupidatat non proident, sunt
        in culpa qui officia deserunt mollit anim id est laborum consectetur
        adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
        laboris nisi ut aliquip ex ea commodo consequat.
      </p>
      <div className="grid grid-cols-[320px_320px_320px_320px] mt-12 justify-between max-sm:grid-cols-1 max-md:grid-cols-2 max-lg:grid-cols-3">
        <AboutImage
          name="John Doe"
          proffession="CEO $ Founder"
          intro="Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum"
          botton="Contact"
          image="https://www.w3schools.com/w3images/team2.jpg"
        />
        <AboutImage
          name="Jane Doe"
          proffession="Architect"
          intro="Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum"
          botton="Contact"
          image="https://www.w3schools.com/w3images/team1.jpg"
        />
        <AboutImage
          name="Mike Rose"
          proffession="Electrical Engineer"
          intro="Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum"
          botton="Contact"
          image="https://www.w3schools.com/w3images/team3.jpg"
        />
        <AboutImage
          name="Dan Star"
          proffession="Architect"
          intro="Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum"
          botton="Contact"
          image="https://www.w3schools.com/w3images/team4.jpg"
        />
      </div>
    </div>
  );
}
