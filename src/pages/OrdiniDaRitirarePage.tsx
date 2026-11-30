import React, { useEffect, useState } from 'react'
import type { OrdineConfermato } from '../components/ordinidaritirare'
import OrdiniDaRitirare from '../components/ordinidaritirare'
import { env } from '../utils/env'
import type { Product } from '../data/menu'
import { ArrowLeft } from 'lucide-react'

const OrdiniDaRitirarePage = () => {

  const [ordiniDaRitirare,setOrdiniDaRitirare] = useState<OrdineConfermato[]>([] as OrdineConfermato[])
  const [menu, setMenu] = useState<Product[]>([])
  const [isLoading,setIsLoading] = useState<boolean>(true)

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

  {/*ordineGetName => Prende il nome cercando nel menu tramite Id*/}
  function ordineGetName(OrdineProductId:string):string{
    return (menu.find(product => product.id === OrdineProductId)).name
  }

  {/*ritiraOrdine => Elimina l'ordine dagli ordiniRitirabili dopo la pressione del pulsante ritira*/}
  async function ritiraOrdine(ordineId: string){
    // setOrdiniDaRitirare(ordiniDaRitirare.filter(ordine => {ordine.id !== ordineId}))
    await fetch(env.backendUrl + "/ordiniDaRitirare/" + ordineId,
      {
        method: "DELETE"
      }
    )

    setOrdiniDaRitirare(prev => prev.filter(ordine => ordine.id !== ordineId))
  }

  
  return (
    <div className="flex flex-col h-screen w-screen items-center justify-center">
        <div>
          {/*Ordini da Ritirare */}
              <div className="flex justify-around items-center mb-6">
                <a href="/">
                    <ArrowLeft className="size-10 p-2 bg-gray-200 rounded-full"/>
                </a>
                <h1 className="text-3xl font-bold  text-center">Ordini Da Ritirare</h1>
            </div>
          <OrdiniDaRitirare
            ordiniDaRitirare={ordiniDaRitirare}
            ordineGetName={ordineGetName}
            onClickRitira={ritiraOrdine}
          />
        </div>
    </div>
  )
}

export default OrdiniDaRitirarePage