import Menu from "../../components/navbar";
import Footer from "../../components/footer";

function Home() {
  return (
    <>
      <Menu />
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <h1 className="text-4xl">
          Hello, IntegralCF Font
        </h1>
        <p className="text-xl mt-4">
          This is text using the Satoshi Font.
        </p>
      </div>
      <Footer />
    </>
  );
}

export default Home;
