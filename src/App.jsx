import { AuthProvider } from './AuthContext';
import Menu from './Menu';

function App() {
  return (
    <AuthProvider>
      <Menu />
    </AuthProvider>
  );
}

export default App;