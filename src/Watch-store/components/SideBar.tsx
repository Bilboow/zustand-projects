import { useState } from "react";
import Navigation from "./Navigation"
import { useFilterStore } from "../store/store";
import { FiChevronDown, FiX } from "react-icons/fi";
import { data } from "../db/data";

/*interface FilterState {
  selectedCountries: string[];
  selectedColors: string[];
  selectedPriceRange: { min: number; max: number } | null;
  setSelectedCountries: (countries: string[]) => void;
  setSelectedColors: (colors: string[]) => void;
  setSelectedPriceRange: (range: { min: number; max: number } | null) => void;
  clearFilters: () => void;
}*/

interface Product {
  country: string;
  img: Record<string, string | undefined>;
  price: number;
}

const SideBar = () => {

    const [isOpen,setIsOpen] = useState<boolean>(false);
    const [countryDropdown,setCountryDropdown] = useState<boolean>(false);
    const [colorDropdown,setColorDropdown] = useState<boolean>(false);
    const [priceDropdown,setPriceDropdown] = useState<boolean>(false);

    const {selectedCountries,
        selectedColors,
        selectedPriceRange,
        setSelectedCountries,
        setSelectedColors,
        setSelectedPriceRange,
        clearFilter} = useFilterStore();

    const toggleSidebar =()=>{
        setIsOpen(!isOpen);
    }
    const toggleCountryDropDown = ()=>{
        setCountryDropdown(!countryDropdown);
    }
    const uniqueCountries = Array.from(
        new Set(data.map((item:Product) => item.country))
    );
    const handleCountrySelection = (country:string)=>{
        setSelectedCountries(selectedCountries.includes(country) ? selectedCountries.filter( c => c!== country):[...selectedCountries,country])
    }
    
    const toggleColorDropDown = () =>{
        setColorDropdown(!colorDropdown);
    }
    const handleColorSelection = (color:string)=>{
        setSelectedColors(selectedColors.includes(color) ? selectedColors.filter( c => c!== color):[...selectedColors,color])
    } 
    const togglePriceDropDown = () =>{
        setPriceDropdown(!priceDropdown);
    }
    const handlePriceRangeSelection = (range:{min:number,max:number,label:string} | null) =>{
        setSelectedPriceRange(range)
    }
    

  return (
    <div>
        <Navigation toggleSidebar = {toggleSidebar}/>

        {/* SideBar */}
        <div className={`fixed top-0 left-0 h-screen w-80 bg-white shadow-lg transform 
        ${isOpen ? "translate-x-0":"-translate-x-full"}
        transition-transform duration-300 ease-in-out z-50`}>

            {/* header with close button */}
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button className="text-xl" onClick={toggleSidebar} >
                    <FiX />
                </button>
            </div>

            {/* Filter */}
            <div className="p-4 space-y-6">
                {/* country filter */}
                <div>
                    <button onClick={toggleCountryDropDown} className="flex justify-between items-center w-full text-left">
                        <span className="font-medium">Country</span>
                        <FiChevronDown className={`transform ${countryDropdown ? "rotate-180": ""}`}/>
                    </button>
                    {countryDropdown && (
                        <div className="mt-2 space-y-2">
                            {uniqueCountries.map((country,index)=>(
                                <div key={index} className="flex items-center" onClick={()=>handleCountrySelection(country)}>
                                    <input type="checkbox" checked={selectedCountries.includes(country)} 
                                    onChange={()=>handleCountrySelection(country)} className="mr-2" />
                                    <span>{country}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                
                {/*color filter */}
                <div>
                    <button onClick={toggleColorDropDown} className="flex justify-between items-center w-full text-left">
                        <span className="font-medium">Color</span>
                        <FiChevronDown className={`transform ${colorDropdown ?"rotate-180":"rotate-0"}`}/>
                    </button>
                    {colorDropdown && (
                        <div className="mt-2 space-y-2">
                            {["black","brown","red","white","golden"].map((color)=>(
                                <div key={color} className="flex items-center" onClick={()=>handleColorSelection(color)}>
                                    <input type="checkbox" checked={selectedColors.includes(color)} 
                                    onChange={()=>handleColorSelection(color)} className="mr-2" />
                                    <span>{color}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* price filter */}
                <div>
                    <button onClick={togglePriceDropDown} className="flex justify-between items-center w-full text-left">
                        <span className="font-medium">Price</span>
                        <FiChevronDown className={`transform ${priceDropdown ? "rotate-180":"rotate-0"}`}/>
                    </button>
                    {priceDropdown && (
                        <div className="mt-2 space-y-2">
                            {[
                                {label:"Below ₹300",min:0,max:300},
                                {label:"₹300 - ₹600",min:300,max:600},
                                {label:"Above ₹600",min:600,max:Infinity},
                            ].map((range)=>(
                                <div key={range.label} className="flex items-center" onClick={()=>handlePriceRangeSelection(range)}>
                                    <input type="radio" checked={selectedPriceRange?.label === range.label} 
                                    onChange={()=>handlePriceRangeSelection(range)} className="mr-2" />
                                    <span>{range.label}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/*footer */}
                <div className="p-4 border-t border-gray-200 flex justify-between">
                    <button onClick={clearFilter} className="bg-black text-white px-4 py-2 rounded-md ml-1">Clear All</button>
                </div>


            </div>

        </div>

        {/* background overlay */}
        {isOpen && (
            <div className="fixed inset-0 bg-black/50 z-40 text-white " onClick={toggleSidebar}></div>
        )}

    </div>
  )
}

export default SideBar