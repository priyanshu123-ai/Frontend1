import { CategoryProvider } from "./context/Category";
import { AuthProvider } from "./context/Category";

import Index from "./(tabs)/index"


export default function App() {
  return (
    <AuthProvider>
      <CategoryProvider>
        <Index />
      </CategoryProvider>
    </AuthProvider>
  );
}
