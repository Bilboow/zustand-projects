import { data } from "../db/data"
import { useFilterStore } from "../store/store"
import ProductCard from "./ProductCard"
import SideBar from "./SideBar"

//console.log(data)
interface Product {
  id:string;  
  country: string;
  img: Record<string, string | undefined>;
  price: number;
}

const WatchStore = () => {
    const {selectedCountries,selectedColors,selectedPriceRange} = useFilterStore();

    const filteredData = data.filter((item:Product)=>{
        const matchColor = selectedColors.length === 0 || Object.keys(item.img).some(color => selectedColors.includes(color));
        const matchPrice = selectedPriceRange ? item.price >= selectedPriceRange.min && item.price <= selectedPriceRange.max : true;
        const matchCountry = selectedCountries.length === 0 || selectedCountries.includes(item.country)

        return matchColor && matchPrice && matchCountry ;
    })

  return (
    <>
        <SideBar/>

        <div className="p-4 flex flex-wrap items-center justify-center">
            {filteredData.map((product:any)=>(
                <ProductCard key={product.id} product={product}/>
            ))}
        </div>


    </>
  )
}

export default WatchStore