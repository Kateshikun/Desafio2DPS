import { Stack, useRouter } from 'expo-router';
import { useEffect} from 'react';
import { AppProvider } from '../context/AppContext';

function AuthWrapper({ children }: { children: any }) {
  const router = useRouter();

//En teoria, aqui se deberia validar si entra la persona o no
//Esta funcion sirve como un filtro en donde tiene que pasar si o si el login cuando se inicia la app
  useEffect(() => {
    const checkAuth = async () => {
      try {
        router.replace('/login');
      } catch (error) {
        console.error('Error en auth:', error);
        router.replace('/login');
      }
    };

    checkAuth();
  }, [router]);

  //Si los datos estuvieran bien entonces renderizamos el siguiente stack
  return <>{children}</>;
}

export default function RootLayout({ children }: { children: any }) {
  return (
    <AppProvider>
      <AuthWrapper>
        <Stack screenOptions={{ headerShown: false }}> //Stack con pantallas principales
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} /> // (tabs) significa que esa carpeta no es rutable, sive para organizar
          <Stack.Screen name="add-transaction" options={{ headerShown: false }} />
          <Stack.Screen name="transaction/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ headerShown: false, presentation: 'modal' }} />
        </Stack>
      </AuthWrapper>
    </AppProvider>
  );
}
