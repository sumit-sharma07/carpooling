import { useEffect } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import AltRouteIcon from '@mui/icons-material/AltRoute';
import Navbar from '../../Components/Navbar.jsx';
import Footer from '../../Components/Footer.jsx';
import '../../Components/InfoPage.css';

const features = [
  { icon: <SearchIcon />, title: 'Find available rides',
    text: 'Explore rides and look for a journey that matches your destination and travel plans.' },
  { icon: <DirectionsCarIcon />, title: 'Offer a ride',
    text: 'Drivers can publish a trip and share available seats with people travelling along the route.' },
  { icon: <LocationOnOutlinedIcon />, title: 'Location-based journeys',
    text: 'View journey routes and location information to make ride discovery easier.' },
  { icon: <PersonOutlineIcon />, title: 'User profiles',
    text: 'Create your account, manage your profile, and keep your ride details in one place.' },
  { icon: <VerifiedUserOutlinedIcon />, title: 'OTP verification',
    text: 'Verify your account with a one-time password for a safer and more trusted community.' },
  { icon: <AltRouteIcon />, title: 'Easy seat booking',
    text: 'Book a seat on a ride in a few clicks and track the rides you have booked.' },
];

const Features = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <Navbar />
      <div className="info-page">
        <div className="info-wrap">
          <div className="info-hero">
            <p className="info-eyebrow">What you can do</p>
            <h1 className="info-title">
              Features built for<span>shared journeys.</span>
            </h1>
            <p className="info-sub">
              Discover the tools that help drivers publish trips and passengers find rides
              for their route.
            </p>
          </div>

          <div className="info-grid">
            {features.map((f) => (
              <div className="info-card" key={f.title}>
                <div className="info-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Features