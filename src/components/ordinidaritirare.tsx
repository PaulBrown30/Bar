import { useState } from "react"
import { FormatPrice } from "../utils/formatPrice"
import type { Ordine } from "./order"
import { cn } from "../utils/cn"
import { MorphIcon } from "morphicons/react"
import { Loader2, Package } from "lucide"

type OrdiniDaRitirareProps = {
    ordiniDaRitirare: OrdineConfermato[],
    ordineGetName: (id:string) => string,
    onClickRitira: (ordineId: string) => Promise<void>,
}

export type OrdineConfermato = {
    id: string,
    name: string,
    classe: string,
    ritiro: "ricreazione" | "pranzo",
    prodotti: Ordine[],
    totale: number,
}

const OrdiniDaRitirare = ({ordiniDaRitirare,ordineGetName,onClickRitira}: OrdiniDaRitirareProps) => {

    const [isWithdrawing,setIsWithdrawing] = useState<boolean>(false)

    async function onRitira(ordineId: string) {
        setIsWithdrawing(true);
        await onClickRitira(ordineId);
        setIsWithdrawing(false)
    }

  return (

        <div className="border-t-2 flex flex-col w-full p-2 gap-2">
            <p
            className="font-bold text-2xl"
            >ORDINI DA RITIRARE</p>
            {ordiniDaRitirare.map(ordineRitirabile => 
                <div
                    className="border rounded-lg"
                    key={ordineRitirabile.name}
                >
                    <div
                    className = "flex flex-row gap-2 p-2 justify-around"
                    > 
                    <p>{ordineRitirabile.name}</p>
                    <p>{ordineRitirabile.classe}</p>
                    <p>{ordineRitirabile.ritiro}</p>
                    <p>{FormatPrice(ordineRitirabile.totale)}</p>
                    </div>

                    <div
                        className="flex flex-col p-2 "
                    >
                        {ordineRitirabile.prodotti.map(ordine => 
                        <div
                        className="flex flex-row gap-2 justify-between px-4"
                        key={ordine.productId}
                        >
                            <p>{"Prodotto: " + ordineGetName(ordine.productId)}</p>
                            <p>{"Quantita: " + ordine.quantity}</p>
                        </div>
                        )}
                        <button 
                        className={cn("flex justify-center gap-2 items-center px-4 py-2 bg-blue-500 rounded-lg text-white hover:cursor-pointer hover:opacity-80",
                            {
                                "hover:opacity-60 opacity-60 cursor-not-allowed" : isWithdrawing
                            }
                        )}
                        disabled = {isWithdrawing}
                        onClick={() =>onRitira(ordineRitirabile.id)}
                        >
                            <MorphIcon
                            className= {isWithdrawing? "animate-spin" : ""}
                            icon={isWithdrawing? Loader2: Package}
                            />
                        RITIRATO
                        </button>
                    </div>
                </div>
            )}
        </div>
  )
}

export default OrdiniDaRitirare