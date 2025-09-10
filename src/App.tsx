import './App.css'
import {Header} from "./components/Header.tsx";
import data from "./assets/recipies.json"
import RecipeCard from "./components/Card.tsx";
import type {Recipe} from "./components/Card.tsx";
import Footer from "./components/Footer.tsx";
function App() {
  return (
    <>
        <Header/>
        <div style={{
            display: 'grid',
            marginTop: '2rem',
            gridTemplateColumns: "repeat(4, 1fr)",
        }}>
            {data.recipes.map((item:Recipe)=> (<RecipeCard recipe={item}></RecipeCard>))}
        </div>
        <Footer/>
    </>
  )
}

export default App
