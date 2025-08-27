export default function ContactText({ type, placeholder, name }) {
  return (
    <div>
      <input
        type={type}
        placeholder={placeholder}
        name={name}
        value={name}
        className="w-full p-2 rounded-lg outline-none"
      />
    </div>
  );
}
