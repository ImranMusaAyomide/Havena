import Header from "@/components/Header";
import Herosection from "@/components/Herosection";
import Across from "@/components/Across";
import Feature from "@/components/Feature";
import Howitworks from "@/components/Howitworks";
import Explorepopular from "@/components/Explorepopular";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Herosection />
      <Across />
      <Feature />
      <Howitworks />
      <Explorepopular />
      <Footer />
    </div>
  );
}
