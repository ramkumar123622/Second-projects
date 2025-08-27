import React from "react";
import { NavLink } from "react-router";
export default function Header() {
  return (
    <div className=" bg-white px-8 py-4 shadow-lg flex justify-between items-center sticky top-0 max-sm:flex-wrap max-sm:justify-center max-w-full ">
      <div className=" flex gap-3">
        <h1 className="tracking-[5px] font-bold text-[15px]">BR</h1>
        <h1 className="tracking-[5px]  text-[15px]">Architects</h1>
      </div>

      <nav className=" tracking-[4px] text-[13px] max-sm:flex-wrap ">
        <NavLink className="px-5 py-3 hover:bg-gray-300" to="/project">
          Projects
        </NavLink>
        <NavLink className="px-5 py-3 hover:bg-gray-300" to="/about">
          About
        </NavLink>
        <NavLink className="px-5 py-3 hover:bg-gray-300" to="/contact">
          Contact
        </NavLink>
      </nav>
    </div>
  );
}

// import React from "react";
// import { NavLink } from "react-router";
// export default function Header() {
//   return (
//     <div className=" bg-white px-8 py-4 shadow-lg flex justify-between items-center sticky top-0 ">
//       <div className=" flex gap-5">
//         <h1 className="tracking-[4px] text-[20px] text-bold">BR</h1>
//         <span className="text-[20px] tracking-[4px]">Architects</span>
//       </div>
//       <div>
//         <nav className=" tracking-[4px] text-[13px]">
//           <NavLink className="px-5 py-3 hover:bg-gray-300" to="/projects">
//             projects
//           </NavLink>
//           <NavLink className="px-5 py-3 hover:bg-gray-300" to="/about">
//             About
//           </NavLink>
//           <NavLink className="px-5 py-3 hover:bg-gray-300" to="/contact">
//             Contact
//           </NavLink>
//         </nav>
//       </div>
//     </div>
//   );
// }
