import "quill/dist/quill.snow.css";
import { useNoteStore } from "../store/store";
import { useQuill } from "react-quilljs";
import { useEffect } from "react";
import SideBar from "./SideBar";



const Note = () => {

    const { editorContent,
    noteColor,
    currentNoteIndex,
    setEditorContent,
    setNoteColor,
    setCurrentNoteIndex,
    addOrUpdatNote} =useNoteStore();

    const {quill,quillRef} = useQuill({placeholder:"Write your note", theme:"snow"});

    useEffect(() => {
    if (!quill) return;

    // Initialize content if editorContent already has value
    quill.root.innerHTML = editorContent || "";

    // Listen for changes
    quill.on("text-change", () => {
      setEditorContent(quill.root.innerHTML);
    });
  }, [quill]);


  return (
    <div className="h-screen flex justify-between">
        {/* Sidebar */}
        <SideBar/>


        {/* Main area */}
        <div className="w-2/3 p-8 h-96 ">
            {/* Text editor (quill) */}
            <div ref={quillRef} />
        

        {/*Color selector */}
        <div className="flex ml-[1rem] items-center mt-4 space-x-4">
          <input type="color" value={noteColor} onChange={(e)=> setNoteColor(e.target.value)}
          className="w-10 h-10 p-1 border rounded-full" />
          <p>Choose a color</p>
        </div>

        {/* save button */}
        <button onClick={addOrUpdatNote}
        className="bg-blue-500 mt-4 ml-[1rem] text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-600 flex items-center "
        >{currentNoteIndex !== null ? "Update Note":"Save note"}</button>

      </div>
    </div>  

  )
}

export default Note