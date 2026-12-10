import { useHashPage } from "./useHashPage";
import { useStoredData } from "./useStoredData";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WheelPage from "./pages/WheelPage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactsPage from "./pages/ContactsPage.jsx";

export default function App() {
  const [page, go] = useHashPage();
  const [data, setData, resetData] = useStoredData();

  return (
    <>
      <Header page={page} go={go} userName={data.name} />
      <main>
        {page === "wheel" && <WheelPage data={data} setData={setData} />}
        {page === "history" && <HistoryPage spins={data.spins} />}
        {page === "profile" && <ProfilePage data={data} setData={setData} resetData={resetData} />}
        {page === "about" && <AboutPage />}
        {page === "contacts" && <ContactsPage />}
      </main>
      <Footer />
    </>
  );
}
