import { houseData } from "../../housedata";
import ProjectImage from "../../components/ProjectImage";
export default function Project() {
  return (
    <div className="px-8 my-15  text-2xl">
      <h1 className="">Projects</h1>
      <hr className="my-5 border-gray-200" />
      <div className="grid grid-cols-4 my-11 max-sm:grid-cols-1 max-md:grid-cols-2 max-lg:grid-cols-3">
        {houseData.map((houseData, id) => {
          return (
            <ProjectImage
              key={houseData.id}
              label={houseData.label}
              image={houseData.image}
            />
          );
        })}
      </div>
    </div>
  );
}
