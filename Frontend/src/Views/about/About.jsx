import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import Navbar from '../../Components/Navbar.jsx';
import Footer from '../../Components/Footer.jsx';
import { useAlert } from '../../Components/AlertContext';
import '../../Components/InfoPage.css';

const About = () => {
  const navigate = useNavigate();
  const { showAlert } = useAlert();

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handlePublish = () => {
    const userId = localStorage.getItem('user');
    const role = localStorage.getItem('role');
    if (!userId || role !== 'driver') {
      showAlert('Login to your driver account first.', 'info');
      navigate('/login');
    } else {
      navigate('/rides/publish');
    }
  };

  return (
    <>
      <Navbar />
      <div className="info-page">
        <div className="info-wrap">
          <div className="info-hero">
            <p className="info-eyebrow">About our community</p>
            <h1 className="info-title">
              Travel together.<span>Make every ride count.</span>
            </h1>
            <p className="info-sub">
              Carpooling makes everyday journeys more affordable, more social, and a little
              kinder to the planet. Our goal is to help people heading in the same direction
              connect and share their ride.
            </p>
            <Button variant="contained" onClick={() => navigate('/rides')}>
              Find your next ride
            </Button>
          </div>

          <div className="info-grid">
            <div className="info-card">
              <h3>Why carpool?</h3>
              <p>
                When people share a journey, they can split travel costs, make better use of
                seats already on the road, and meet fellow commuters along the way.
              </p>
            </div>
            <div className="info-card">
              <h3>Our purpose</h3>
              <p>
                We bring riders and drivers together through a simple platform to discover
                rides or offer seats on journeys they are already planning.
              </p>
            </div>
            <div className="info-card highlight">
              <h3>Going the same way?</h3>
              <p>
                Find a ride that fits your route, or publish your trip and connect with
                passengers travelling in the same direction.
              </p>
              <Button variant="outlined" onClick={handlePublish}>Offer a ride</Button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;