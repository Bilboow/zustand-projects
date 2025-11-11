import { usePasswordStore } from "../store/Store"


const PasswordGenerator = () => {

    const {
        length,
        includeNumbers,
        includeSymbols,
        includeUppercase,
        includeLowercase,
        generatedPassword,
        setLength,
        toggleNumbers,
        toggleSymbols,
        toggleUppercase,
        toggleLowercase,
        generatePassword
    } = usePasswordStore();

    const handleGeneratePassword = ()=> generatePassword();

  return ( 
    <div className="p-8 w-[40rem] mx-auto bg-white rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold mb-4">Password Generator</h1>

        <div className="flex flex-col gap-4">
            <div>
                <label htmlFor="length" className="block text-sm font-medium text-gray-700">Password Length</label>
                <input type="number" value={length} id="length" 
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-400"
                onChange={(e)=>setLength(+e.target.value)} min={4} max={64}/>
            </div>

            {/* toggle buttons */}
            <div className="flex items-center">
                <input type="checkbox" checked={includeNumbers} onClick={toggleNumbers} />
                <label className="ml-2 text-sm">Include numbers</label>
            </div>
            <div className="flex items-center">
                <input type="checkbox" checked={includeSymbols} onClick={toggleSymbols} />
                <label className="ml-2 text-sm">Include symbols</label>
            </div>
            <div className="flex items-center">
                <input type="checkbox" checked={includeLowercase} onClick={toggleLowercase} />
                <label className="ml-2 text-sm">Include lowercase</label>
            </div>
            <div className="flex items-center">
                <input type="checkbox" checked={includeUppercase} onClick={toggleUppercase} />
                <label className="ml-2 text-sm">Include uppercase</label>
            </div>
            
            <button onClick={handleGeneratePassword} 
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            > Generate Password</button>

            {generatedPassword && (
                <div className="mt-4 p-4 bg-gray-100 rounded-lg ">
                    <p className="text-lg break-all">{generatedPassword}</p>
                </div>
            )}
        </div>
    </div>
  )
}

export default PasswordGenerator