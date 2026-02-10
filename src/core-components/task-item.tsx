import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import React from "react";
import InputCheckbox from "../components/input-checkbox";
import Text from "../components/text";
import trashIcon from "../assets/trash.svg?react"
import checkIcon from "../assets/check.svg?react"
import pencilIson from "../assets/pencil.svg?react"
import xIcon from "../assets/x.svg?react"
import InputText from "../components/input-text";



export default function TaskItem(){
    const [isEditing, setIsEditing] = React.useState(false)

    function handlingEditTask(){
       setIsEditing(true); 
    }

    function handleExitEditTask(){
        setIsEditing(false)
    }

    return (
    <Card size="md" className="flex items-center gap-3">
        {!isEditing ? (   
        <>
        <InputCheckbox/>
        <Text className="flex-1">
            Fazer compras da semana 
        </Text>
        <div className="flex gap-1">
            <ButtonIcon icon={trashIcon} variant="tertiary"/>
            <ButtonIcon
             icon={pencilIson}
             variant="tertiary" 
             onClick={handlingEditTask}/>
        </div>
        </> 
        ):(
        <>
        <InputText className="flex-1"/>
        <div className="flex gap-1">
            <ButtonIcon icon={xIcon} variant="secondary" onClick={handleExitEditTask}/>
            <ButtonIcon icon={checkIcon} variant="primary"/>
        </div>
        </>    
    )} 
    </Card>
   )
}