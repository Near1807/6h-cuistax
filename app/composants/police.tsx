type PoliceProps = {
  className?: string;
  children: React.ReactNode;
};

export function H1(props: PoliceProps) {
  return (
    <h1 className={`text-xl font-bold mb-4 text-blue-950 ${props.className}`}>
      {props.children}
    </h1>
  );
}
export function H2(props: PoliceProps) {
  return (
    <h2 className={`text-lg font-semibold text-blue-950 ${props.className}`}>
      {props.children}
    </h2>
  );
}
export function T(props: PoliceProps) {
  return (
    <p className={`text-sm/7 text-black${props.className}`}>{props.children}</p>
  );
}
export function L1(props: PoliceProps) {
  return (
    <h1 className={`text-xs text-black${props.className}`}>{props.children}</h1>
  );
}
