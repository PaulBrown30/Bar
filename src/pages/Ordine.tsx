import { useEffect, useState } from "react"
import Order from "../components/order"
import { type Ordine } from "../components/order"
import { env } from "../utils/env"
import type { Product } from "../data/menu"
import type { OrdineConfermato } from "../components/ordinidaritirare"
import { ArrowLeft, Loader2 } from "lucide-react"


const Ordine = () => {

    const [ordiniDaRitirare,setOrdiniDaRitirare] = useState<OrdineConfermato[]>([] as OrdineConfermato[])
    const [isLoading,setIsLoading] = useState<boolean>(true)
    const [carrello, setCarrello] = useState<Ordine[]>([])
    const [menu, setMenu] = useState<Product[]>([])
    
    useEffect(() => {
    fetch(env.backendUrl + "/menu")
        .then(res => res.json())
        .then(data => {
        setMenu(data);
        })
    },[])

    useEffect(() => {
        fetch(env.backendUrl + "/ordiniDaRitirare")
        .then(res => res.json())
        .then(data => {
        setOrdiniDaRitirare(data);
        setIsLoading(false);
        })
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

    {/*subCarrello => toglie un prodotto dal carrello*/}
    function subCarrello(productId : string){
        let nuovoCarrello = [] as Ordine[];
        if (carrello.find(ordine => ordine.productId === productId)){
        nuovoCarrello = carrello.map(ordine => ordine.productId === productId? {...ordine, quantity: ordine.quantity - 1} : ordine).filter(ordine => ordine.quantity > 0)
        setCarrello(nuovoCarrello)
        } 
        localStorage.setItem("Carrello",JSON.stringify(nuovoCarrello))
    }

    {/*carrelloCostSum => Calcola il costo totale del carrello cercando i prezzi dal Menu*/}
    function carrelloCostSum(ordini: Array<Ordine>): number{
        return ordini.reduce((totale,ordine) => {
            const prezzo = ordineGetPrice(ordine.productId);
            return totale + (prezzo * ordine.quantity);
        },0)
    }

    {/*ordineGetName => Prende il nome cercando nel menu tramite Id*/}
    function ordineGetName(OrdineProductId:string):string{
        return (menu.find(product => product.id === OrdineProductId)).name
    }

    {/*ordineGetPrice => Prende il prezzo cercando nel menu tramite Id*/}
    function ordineGetPrice(OrdineProductId: string):number{
        return (menu.find(product => product.id === OrdineProductId)).price
    }

    {/*confermaOrdine => aggiunge un ordine agli ordini da ritirare*/}
    async function confermaOrdine(ordineConfermato: Omit<OrdineConfermato, "id">) {
        // setOrdiniDaRitirare([...ordiniDaRitirare,ordineConfermato])

        const res = await fetch(env.backendUrl + "/ordiniDaRitirare",{
        method: "POST",
        body: JSON.stringify(ordineConfermato),
        headers: {"Content-Type": "application/json"}
        })

        const newConfirmOrder = await res.json();
        setOrdiniDaRitirare(prev => [newConfirmOrder,...prev])
    }

    {/*svuotaCarrello => svuota il carrello*/}
    function svuotaCarrello(){
        setCarrello([])
        localStorage.setItem("Carrello",JSON.stringify([]))
    }

    {/*quantitaOrdiniARicreazione => ritorna il numero di ordini a Colazione*/}
    function quantitaOrdiniARicreazione():number{
        return (ordiniDaRitirare.filter(ordine => ordine.ritiro === "ricreazione").length)
    }


  return (
    <>
        <div className="flex flex-col h-screen w-screen items-center justify-center">
            <div>
                <div className="flex justify-around items-center mb-2 p-4">
                    <a href="/">
                        <ArrowLeft className="size-10 p-2 bg-gray-200 rounded-full"/>
                    </a>
                    <h1 className="text-3xl font-bold  text-center">Dettagli Ordine </h1>
                </div>
                {/*Carrello/ Ordine Totale*/}
                {isLoading? <Loader2 className=""/> :
                <Order
                carrello={carrello}
                addCarrello={addCarrello}
                subCarrello={subCarrello}
                costSum={carrelloCostSum}
                getName={ordineGetName}
                getPrice={ordineGetPrice}
                svuotaCarrello = {svuotaCarrello}
                confermaOrdine = {confermaOrdine}
                quantitaOrdiniARicreazione = {quantitaOrdiniARicreazione}
                />
                }
            </div>
        </div>
    </>
  )
}

export default Ordine