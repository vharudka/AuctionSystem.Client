import Navbar from "./Navbar";

export default function NavbarLayout({ children }: any) {
  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        {children}
      </div>
    </>
  );
}