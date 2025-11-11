import { create } from "zustand";

interface ProductState{
    productStates: Record<
      string,
      {
        currentImage:string;
        hover:boolean;
      }
    >;
    setProductImage:(productId:string,image:string)=>void;
    setProductHover:(productId:string,hover:boolean)=>void;
    initializeProduct:(productId:string,initialImage:string)=>void;
};

interface FilterState{
    selectedCountries:string[];
    selectedColors:string[];
    selectedPriceRange:{min:number,max:number} | null;
    setSelectedCountries:(countries:string[])=>void;
    setSelectedColors:(colors:string[])=>void;
    setSelectedPriceRange:(range:{min:number , max:number} | null)=>void;
    clearFilter:()=>void;
};

//  ......Products data.........
export const useProductStore = create<ProductState>((set)=>({
    productStates:{},
    setProductImage:(productId, image)=>{
        set((state)=>({      //copy prev products => now copy new product using ID
            productStates:{...state.productStates,[productId]:{...state.productStates[productId],currentImage:image}}
        }))
    },
    setProductHover:(productId, hover)=>{
        set((state)=>({
            productStates:{...state.productStates,[productId]:{...state.productStates[productId],hover}}
        }))
    },
    initializeProduct:(productId, initialImage)=>{
        set((state)=>({
            productStates:{...state.productStates, [productId]:{currentImage:initialImage,hover:false}}
        }))
    }

}));


// .........Filter...............
export const useFilterStore = create<FilterState>((set)=>({
    selectedCountries:[],
    selectedColors:[],
    selectedPriceRange:null,
    
    setSelectedCountries:(countries)=>{
        set({selectedCountries:countries})
    },
    setSelectedColors:(colors)=>{
       set({selectedColors:colors}) 
    },
    setSelectedPriceRange:(range)=>{
        set({selectedPriceRange:range})
    },
    clearFilter:()=>{
        set({
            selectedCountries:[],
            selectedColors:[],
            selectedPriceRange:null
        })
    },
}));

