export function BasicCard(props: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={` bg-gray-50 border rounded-xl border-gray-300 p-4 ${props.className}`}
    >
      {props.children}
    </div>
  );
}
