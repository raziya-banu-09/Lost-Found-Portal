import {BrowserRouter, Routes, Route} from 'react-router-dom'

import Home from "./pages/Home"
import ReportLost from "./pages/ReportLost"
import ReportFound from "./pages/ReportFound"
import SearchItems from "./pages/SearchItems"
import NotFound from "./pages/NotFound"
import Navbar from "./components/Navbar"
import Footer from './components/Footer'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/report-lost" element={<ReportLost />} />
          <Route path="/report-found" element={<ReportFound />} />
          <Route path="/search" element={<SearchItems />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
