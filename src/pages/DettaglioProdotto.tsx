import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { env } from "../utils/env"
import type { Product } from "../data/menu"
import { FormatPrice } from "../utils/formatPrice"
import { ArrowLeft, Loader2, Plus} from "lucide-react"
import { type Ordine } from "../components/order"
import { cn } from "../utils/cn"



const DettaglioProdotto = () => {

    const { id } = useParams<string>()
    const [product, setProduct] = useState<Product>()
    const [carrello, setCarrello] = useState<Ordine[]>([])
    const [isLoading,setIsLoading] = useState<boolean>(true)

    useEffect(() => {
        fetch(env.backendUrl + "/menu/" + id)
        .then(res => res.json())
        .then(data => setProduct(data))
        .then(() =>  {
            const dati = localStorage.getItem("Carrello")
            if (dati){
                setCarrello(JSON.parse(dati))
                setIsLoading(false)
            }
        })
    },[id])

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

    {/*Menu disable Add => disabilita il pulsante di aggiunta prodotti (5 max)*/}
    function menuDisableAdd(id: string): boolean{
        return (carrello.find(ordine => ordine.productId === id))?.quantity >= 5
    }

    


  return (
    
    <div className="flex flex-col h-screen w-screen items-center justify-center">
        {isLoading? <Loader2 className="animate-spin size-10"/> : 
        <div className="flex flex-col gap-2 p-4 w-100 rounded-xl shadow-2xl">
            <div className="flex justify-around items-center mb-6">
                <a href="/">
                    <ArrowLeft className="size-10 p-2 bg-gray-200 rounded-full"/>
                </a>
                <h1 className="text-3xl font-bold  text-center">Dettagli Prodotto</h1>
            </div>
            <div className="flex justify-between">
                <p>Nome: </p>
                <p>{product?.name}</p>
            </div>
            <div className="flex justify-between">
                <p>Categoria: </p>
                <p>{product?.category}</p>
            </div>
            <div className="flex justify-between">
                <p>Prezzo: </p>
                <p>{product? FormatPrice(product.price): ""}</p>
            </div>

            <button 
                className={cn("flex self-center items-center px-4 py-2 bg-blue-500 text-white rounded-4xl shadow-2xl hover:opacity-80 hover:cursor-pointer disabled:bg-red-500 disabled:opacity-60 disabled:hover:opacity-60 disabled:cursor-not-allowed")}
                onClick={() => addCarrello(product?.id)}
                disabled = {menuDisableAdd(product?.id)}
                >
                
                <Plus className=""/>
                <p>Aggiungi al carrello</p>
            </button>
        </div>
        }
    </div>
  )
}

export default DettaglioProdotto