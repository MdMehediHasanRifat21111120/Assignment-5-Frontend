import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ContactProvider } from './context/ContactContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/layout/Navbar';
import HomePage from './pages/HomePage';
import AddContactPage from './pages/AddContactPage';
import EditContactPage from './pages/EditContactPage';
import ViewContactPage from './pages/ViewContactPage';

function App() {
  return (
    <Router>
      <ToastProvider>
        <ContactProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/add" element={<AddContactPage />} />
            <Route path="/edit/:id" element={<EditContactPage />} />
            <Route path="/contact/:id" element={<ViewContactPage />} />
          </Routes>
        </ContactProvider>
      </ToastProvider>
    </Router>
  );
}

export default App;