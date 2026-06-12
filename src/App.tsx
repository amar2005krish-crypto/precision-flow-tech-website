/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Capabilities from './components/Capabilities';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-steel-dark antialiased selection:bg-primary/20 selection:text-primary">
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Capabilities />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
