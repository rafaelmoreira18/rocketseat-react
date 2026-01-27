import Text from "./components/text"
import TrashIcon from "./assets/trash.svg?react"


export default function App() {
  return (
  <div className="grid gap-3">
   <div className="flex flex-col gap-2">
    <Text variant="body-sm-bold" className="text-pink-base">
      Olá mundo!
    </Text>
    <Text className="text-green-base">
      Olá mundo!
    </Text>
     <Text variant="body-sm-bold">
      Olá mundo!
    </Text>
   </div>
    
    <div className="felx gap-1">
        <TrashIcon/>
    </div>
  </div>
  )
}

 