import Hero from '../components/Hero';
import PriceList from '../components/PriceList';
import TrendingOffers from '../components/TrendingOffers';
import WhyChooseUs from '../components/WhyChooseUs';
import './Home.css';

const Home = () => {
  return (
    <>
      <Hero />
      <PriceList />
      <TrendingOffers />
      <WhyChooseUs />
    </>
  );
};

export default Home;
