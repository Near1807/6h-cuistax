type formProps = {
  className?: string;
  children: React.ReactNode;
  name?: string;
};

export function Input(props: formProps) {
  return (
    <div className="flex items-center">
      <label className="m-1 text-gray-800">{props.children}</label>
      <input
        required
        name={props.name}
        className="p-1 h-6 border rounded-sm border-gray-500"
        type="text"
      />
    </div>
  );
}

export function Divider() {
  return (
    <>
      <div className="h-5"></div>
    </>
  );
}

export function Button(props: formProps) {
  return (
    <button
      type="submit"
      className={`mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-amber-400 center ${props.className}`}
    >
      {props.children}
    </button>
  );
}
