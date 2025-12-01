import { createContext, useState, type ReactNode} from "react";



export const Context = createContext<any>({})

export const SelectContext =({children}:{children:ReactNode}) =>{
   
       const [regionName, setregionName] = useState<string>("Toshkent");
   
    return(
      <Context.Provider value={{setregionName,regionName}}>
        {children}
      </Context.Provider>
    )
}