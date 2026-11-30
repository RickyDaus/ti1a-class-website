export default function Container({ children, className = "" }) {
  return (
    <div className={`w-full max-w-[1120px] mx-auto px-4 md:px-10 ${className}`}>
      {children}
    </div>
  );
}
