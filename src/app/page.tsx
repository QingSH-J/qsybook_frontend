import Image from "next/image";
import {NavigationMenuDemo} from "../components/ui/navbar" // 假设Navbar组件在这个路径
export default function Home() {
  return (
    <div className="flex w-full">
      <NavigationMenuDemo />
    </div>
  )
}
