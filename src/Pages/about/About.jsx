export default function About() {
  return (
    <div className="mt-[50px] justify-center grid grid-cols-[500px_500px]  max-sm:grid-cols-1">
      <div className=" p-10 ">
        <img
          className=""
          src="https://www.w3schools.com/w3images/tablesetting2.jpg"
          alt=""
        />
      </div>
      <div className=" p-10">
        <h1 className="text-4xl text-center mt-5 tracking-[5px]">
          {" "}
          About Catering
        </h1>
        <h3 className=" mt-8 text-center tracking-[5px]">
          Tradition since 1889
        </h3>
        <p className="mt-5 tracking-wider">
          The Catering was founded in blabla by Mr. Smith in lorem ipsum dolor
          sit amet, consectetur adipiscing elit consectetur adipiscing elit, sed
          do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
          ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute iruredolor in reprehenderit
          in voluptate velit esse cillum dolore eu fugiat nulla pariatur.We only
          use seasonal ingredients.
        </p>
        <p className="mt-4 text-gray-500 tracking-wider">
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
          officia deserunt mollit anim id est laborum consectetur adipiscing
          elit, sed do eiusmod temporincididunt ut labore et dolore magna
          aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
          laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </div>
    </div>
  );
}
