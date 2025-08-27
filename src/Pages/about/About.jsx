import AboutImage from "./AboutImage";
import { Member } from "./Member";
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
      <div className="grid max-sm:gap-10 max-md:gap-10 max-lg:gap-10 grid-cols-[320px_320px_320px_320px] mt-12 justify-between max-sm:grid-cols-1 max-md:grid-cols-2 max-lg:grid-cols-3">
        {Member.map((Member) => {
          return (
            <AboutImage
              key={Member.id}
              image={Member.image}
              name={Member.name}
              proffession={Member.proffession}
              button={Member.button}
              bio={Member.bio}
            />
          );
        })}
      </div>
    </div>
  );
}
