import './styles/app.scss';
import PageRoutes from './routes/page-routes';
import NoInternetOverlay from './noInternetOverLay';
import { ShopProvider } from './services/context/shop-provider';

function App() {
  return (
    <div className="App">
      <ShopProvider>
        <PageRoutes />
        <NoInternetOverlay />
      </ShopProvider>
    </div>
  );
}

export default App;
