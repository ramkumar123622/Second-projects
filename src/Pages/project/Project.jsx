import ProjectImage from "../../components/ProjectImage";

export default function Project() {
  return (
    <div className="px-8 my-15  text-2xl">
      <h1 className="">Projects</h1>
      <hr className="my-5 border-gray-200" />
      <div className="grid grid-cols-4 my-11 max-sm:grid-cols-1 max-md:grid-cols-2 max-lg:grid-cols-3">
        <ProjectImage
          label="Summer House"
          image="https://www.w3schools.com/w3images/house5.jpg"
        />
        <ProjectImage
          label=" Brick House"
          image="https://www.w3schools.com/w3images/house2.jpg"
        />
        <ProjectImage
          label="Renovated"
          image="https://www.w3schools.com/w3images/house3.jpg"
        />
        <ProjectImage
          label="Barn House"
          image="https://www.w3schools.com/w3images/house4.jpg"
        />
        <ProjectImage
          label="Summer House"
          image="https://www.w3schools.com/w3images/house2.jpg"
        />
        <ProjectImage
          label=" Brick House"
          image="https://www.w3schools.com/w3images/house4.jpg"
        />
        <ProjectImage
          label="Factory House"
          image="https://www.w3schools.com/w3images/house5.jpg"
        />
        <ProjectImage
          label="Barn House"
          image="https://www.w3schools.com/w3images/house2.jpg"
        />
      </div>
    </div>
  );
}
