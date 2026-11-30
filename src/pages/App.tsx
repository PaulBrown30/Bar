import { useEffect, useState } from "react"
import Menu from "../components/menu"
import { type Ordine } from "../components/order"
import { env } from "../utils/env"
import type { Product } from "../data/menu"
import {  ArrowRight, Loader2, Search, SearchCodeIcon } from "lucide-react"

export type OrdineConfermato = {
  id : string,
  name: string,
  classe: string,
  ritiro: "ricreazione" | "pranzo",
  prodotti: Ordine[],
  totale: number,
}


function App() {

  
  const [carrello, setCarrello] = useState<Ordine[]>([])
  const [menu, setMenu] = useState<Product[]>([])
  const [isLoading,setIsLoading] = useState<boolean>(true)
  const [search,setSearch] = useState<string>("")

  useEffect(() => {
    if(localStorage.getItem("search")){
      setSearch(localStorage.getItem("search")!)
      searchMenu(localStorage.getItem("search")!)
    } else{
      fetch(env.backendUrl + "/menu")
        .then(res => res.json())
        .then(data => {
          setMenu(data);
          setIsLoading(false);
        })
    }
  },[])
  
  useEffect(() => {
    if(localStorage.getItem("search")){
      setSearch(localStorage.getItem("search")!)
    }
  },[])

  useEffect(() => {
    const data = localStorage.getItem("Carrello")
    if(data){
      setCarrello(JSON.parse(data));
    }
  },[])

  {/*addCarrello => aggiunge un prodotto al carrello (+1 quantita || + elemento nella lista)*/}
  function addCarrello(productId : string){
    let nuovoCarrello = [] as Ordine[];
    if (carrello.find(ordine => ordine.productId === productId)){
      nuovoCarrello = carrello.map(ordine => ordine.productId === productId? {...ordine, quantity: ordine.quantity + 1} : ordine)
      setCarrello(nuovoCarrello)
    } else {
      nuovoCarrello = [...carrello, { productId: productId, quantity: 1}]
      setCarrello(nuovoCarrello);
    }
    localStorage.setItem("Carrello",JSON.stringify(nuovoCarrello))
  }

  async function searchMenu(queryString: string) {
    setIsLoading(true)
    if (!queryString){    
      fetch(env.backendUrl + "/menu")
      .then(res => res.json())
      .then(data => {
        setMenu(data);
        setIsLoading(false);
      })
    } else{
      const whereQuery = JSON.stringify({
        or: [
          { name: { contains: queryString } },
          { description: { contains: queryString } }
        ]
      });
      
      await fetch(env.backendUrl + '/menu?_where='+ encodeURIComponent(whereQuery))
        .then(res => res.json())
        .then(data => {
          setMenu(data);
          setIsLoading(false)
        })
    }
  }


  {/*Menu disable Add => disabilita il pulsante di aggiunta prodotti (5 max)*/}
  function menuDisableAdd(id: string): boolean{
    return (carrello.find(ordine => ordine.productId === id))?.quantity >= 5
  }


  return <>
    <section className="flex flex-col justify-center items-center">
      <div className="flex flex-col justify-center items-center max-w-200 gap-4 shadow-2xl p-4">


        <p className="mb-2 font-bold text-3xl">PRODOTTI</p>
        <div className="flex items-center  gap-2">
          <button 
            className="p-3 bg-gray-300 hover:opacity-80 hover:cursor-pointer rounded-full"
            onClick={()=>{searchMenu(search!)}}
          >
            <Search/>
          </button>
          <input 
            className="px-4 py-2"
            type="text" 
            placeholder="Ricerca" 
            value={search} 
            onChange={(e) => {setSearch(e.target.value); localStorage.setItem("search",e.target.value)}}
          />
        </div>

        {/*MENU */}
        {isLoading?<Loader2 className="animate-spin size-10"/>: <Menu
          menu = {menu}
          addCarrello = {addCarrello}
          disabledAdd = {menuDisableAdd}
          />
        }


        {/*Carrello/ Ordine Totale*/}
        <div className="flex justify-around items-center mb-2 p-4 gap-2">
          <h1 className="text-3xl font-bold text-center">Dettagli Ordine </h1>
          <a href="/Ordine">
            <ArrowRight className="size-10 p-2 bg-gray-200 rounded-full"/>
          </a>
        </div>


        {/*Ordini da Ritirare/ Ordine Totale*/}
        <div className="flex justify-around items-center mb-2 p-4 gap-2">
          <h1 className="text-3xl font-bold text-center">Ordini da Ritirare</h1>
          <a href="/OrdiniDaRitirare">
            <ArrowRight className="size-10 p-2 bg-gray-200 rounded-full"/>
          </a>
        </div>
        




      </div>
    </section>
  </>
}

export default App