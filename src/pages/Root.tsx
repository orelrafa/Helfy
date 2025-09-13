import { Outlet, useNavigation } from 'react-router-dom';
import Header from '../components/Header';

function RootLayout() {
  const navigation = useNavigation();
  return (
    <>
      <Header />
      <main>
        {navigation.state === 'loading' && (
          <p style={{ textAlign: 'center' }}>Loading...</p>
        )}
        <Outlet />
      </main>
    </>
  );
}

export default RootLayout;
