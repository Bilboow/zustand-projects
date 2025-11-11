import { create } from "zustand";

interface FormFields{
    label:string;
    type: "text" | "number" | "password" | "textarea" | "date" |"file";
    value:string;
}

interface FormStore{
    formFields: FormFields[];
    addField:(field:FormFields)=>void;
    removeField:(index:number)=>void;
    updateField:(index:number,updatedFields:FormFields)=>void;
    resetForm:()=>void;
}

export const useFormStore = create<FormStore>((set)=>({
    formFields:[],
    addField:(field)=>{
        set((state)=>({formFields:[...state.formFields,field]}))
    },
    removeField:(index)=>{
        set((state)=>({formFields:state.formFields.filter((_,i)=> i!==index)}))
    },
    updateField:(index,updatedFields)=>{
        set((state)=>({formFields:state.formFields.map((field,i)=>(i === index ? updatedFields:field))}))
    },
    resetForm:()=>{
        set({formFields:[]})
    }
}))