import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Proces from './components/Proces';
import Usluge from './components/Usluge';
import PreIPosle from './components/PreIPosle';
import Galerija from './components/Galerija';
import FAQ from './components/FAQ';
import Kontakt from './components/Kontakt';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

function App() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedPackage, setSelectedPackage] = React.useState(null);

  const openModal = (pkgName = null) => {
    setSelectedPackage(pkgName);
    setIsModalOpen(true);
  };

  return (
    <div className="w-full min-h-screen bg-background text-foreground flex flex-col overflow-x-hidden selection:bg-accent/30 selection:text-foreground">
      <Navbar onOpenModal={() => openModal()} />
      <main>
        {/* Correct Order Based on User Requirements */}
        <Hero onOpenModal={() => openModal()} />
        <Proces />
        <Usluge onSelectPackage={(pkg) => openModal(pkg)} />
        <PreIPosle />
        <Galerija />
        <FAQ />
        <Kontakt />
      </main>
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        preselectedPackage={selectedPackage} 
      />
      <Footer />
    </div>
  );
}

export default App;
