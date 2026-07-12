import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";

function Layout({ children }) {
  return (
    <>
      <Sidebar />

      <Header />

      <main
        style={{
          marginLeft: "240px",
          padding: "30px",
          marginTop: "70px",
        }}
      >
        {children}
      </main>
    </>
  );
}

export default Layout;