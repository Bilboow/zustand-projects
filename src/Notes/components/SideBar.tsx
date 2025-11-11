import { useNoteStore } from "../store/store"



const SideBar = () => {
    const {notes,search,selectNote,setSearch} = useNoteStore();
    const filteredNotes = notes.filter((note)=>note.text.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="w-1/3 h-screen bg-white p-4 shadow-lg">
        <div className="flex items-center mb-4">
            <input type="text" value={search} placeholder="Search note..." onChange={(e)=>setSearch(e.target.value)}
            className="w-full border-b focus:outline-none"
            />
        </div>

        {/* note list */}
        {filteredNotes.length > 0 ? (
            filteredNotes.map((note,index)=>(
                <div key={index} onClick={()=>selectNote(index)}
                className="flex items-center p-4 mb-2 rounded-lg shadow-md cursor-pointer hover:bg-gray-300"
                >
                    {/* color circle */}
                    <div className="w-4 h-4 rounded-full mr-2" style={{backgroundColor:note.color,border:"1px solid #000"}} />
                    <div className="truncate" dangerouslySetInnerHTML={{__html:note.text}}></div>
                </div>
            ))
        ):(
            <p> No new Notes</p>
        )}
    </div>
  )
}

export default SideBar