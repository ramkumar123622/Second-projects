import { contactData } from "../../contactData";

export default function Contact() {
  function handleClick() {
    alert("Your Message is Sent");
  }
  return (
    <div>
      <div className="my-15 mx-8 text-2xl">
        <h1>Contact</h1>
        <hr className=" border-gray-200 my-4" />
      </div>

      <form className="space-y-5 mt-10">
        {contactData.map((contact) => (
          <div className="border-1 border-gray-300 mx-8 rounded-lg">
            <div
              key={contact.id}
              className="border   border-transparent rounded-lg "
            >
              <input
                type={contact.type}
                name={contact.name}
                placeholder={contact.placeholder}
                value={contactData[contact.name]}
                className="w-full p-2 rounded-lg  "
              />
            </div>
          </div>
        ))}

        <button
          type="submit"
          onClick={handleClick}
          className="bg-blue-500 text-white px-4 py-2 border-transparent rounded-lg mx-8"
        >
          SEND MESSAGE
        </button>
      </form>
      <div className="bg-black text-white p-8 my-8 text-center font-bold text-2xl ">
        <h1>Power by w3.css</h1>
      </div>
    </div>
  );
}
