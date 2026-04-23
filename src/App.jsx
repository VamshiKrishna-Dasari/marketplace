import React, { useState } from "react";
import HomePage from "./pages/HomePage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import SellerProfilePage from "./pages/SellerProfilePage";

function App() {
  const [page, setPage] = useState("home");
  const [selectedService, setSelectedService] = useState(null);
  const [selectedSeller, setSelectedSeller] = useState(null);

  const goToService = (service) => {
    setSelectedService(service);
    setPage("detail");
  };

  const goToSeller = (seller) => {
    setSelectedSeller(seller);
    setPage("seller");
  };

  const goHome = () => setPage("home");
  const goDetail = () => setPage("detail");

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 1100, margin: "0 auto" }}>
      {page === "home" && (
        <HomePage onSelectService={goToService} />
      )}
      {page === "detail" && selectedService && (
        <ServiceDetailPage
          service={selectedService}
          onBack={goHome}
          onViewProfile={goToSeller}
        />
      )}
      {page === "seller" && selectedSeller && (
        <SellerProfilePage
          seller={selectedSeller}
          onBack={goDetail}
          onSelectService={goToService}
        />
      )}
    </div>
  );
}

export default App;
