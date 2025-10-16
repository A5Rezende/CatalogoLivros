import LivroList from "./components/LivroList";
import LivroForm from "./components/LivroForm";
import Menu from "./components/Menu";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Menu />
        <Routes>
          <Route path='/' element={<LivroList />} />
          <Route path='/novo' element={<LivroForm />} />
          <Route path='/editar/:id' element={<LivroForm />} />
        </Routes>
    </BrowserRouter>
  )
}

export default App