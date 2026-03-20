import Heading from './Heading'
import Point_upper from './Points_upper'
const Navbar = () => {
return (
    <div className='flex'>
    <div className='hidden sm:block sm:w-20 md:w-64 bg-red-400 h-screen sticky top-0 overflow-y-auto'>
        <Heading />
        <Point_upper />
    </div>
    
    </div>
)
}

export default Navbar
