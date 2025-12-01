
import { Select } from "antd";
import type { CommmonType } from "../@types";
import { useContext } from "react";
import { Context } from "../context/Context";



const CustomSelect: React.FC = () => {
  
  const {setregionName} = useContext(Context);

  const handleSelect = (label:CommmonType)=> {
    const regionName = label.label.replace("viloyati","").replace("Xorazm","Xiva").replace(" Respublikasi","").trim();
    
    setregionName(regionName.trim());
  }
  
  return(
    <Select onChange={(_,label) => handleSelect(label as CommmonType)}
      showSearch={{
        optionFilterProp: "label",
        filterSort: (optionA, optionB) =>
          (optionA?.label ?? "")
            .toLowerCase()
            .localeCompare((optionB?.label ?? "").toLowerCase()),
      }}
      style={{ width: "full" }}
      placeholder="Search to Select"
      className="w-full"
      options={[
        { value: "1", label: "Toshkent viloyati" },
        { value: "2", label: "Samarqand viloyati" },
        { value: "3", label: "Farg'ona viloyati" },
        { value: "4", label: "Namangan viloyati" },
        { value: "5", label: "Andijon viloyati" },
        { value: "6", label: "Buxoro viloyati" },
        { value: "7", label: "Navoiy viloyati" },
        { value: "8", label: "Xorazm viloyati" },
        { value: "9", label: "Surxandaryo viloyati" },
        { value: "10", label: "Qashqadaryo viloyati" },
        { value: "11", label: "Sirdaryo viloyati" },
        { value: "12", label: "Qoraqalpog'iston Respublikasi" },
      ]}
    />
  )
  };

export default CustomSelect;
