import { Calendar } from "lucide-react"
import { User } from "lucide-react"

const Top_navbar = () => {
return <div className="flex items-center justify-between px-8 py-6 bg-gray-300">
    <div className="flex items-center gap-16"><h2 className="text-2xl text-black font-bold">Analytics</h2>
    <div className="flex justify-center items-center border rounded-lg bg-white text-black p-2"><p className="text-sm">01.08.2022 - 31.08.2022</p>
<Calendar size={16} className=" ml-2 flex items-center cursor-pointer" /></div>
    </div>


    <div className="ml-auto">
        <div className="flex text-2xl justify-center items-center"><User size={24} className="font-bold hover:cursor-pointer"></User> Mani</div>
    </div>
</div>
}

export default Top_navbar