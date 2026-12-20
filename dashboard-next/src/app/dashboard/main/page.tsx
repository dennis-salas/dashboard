import { WidgetGrid } from "@/src/components/dashboard/WidgetGrid"


export const metadata = {
  title: 'Admin Dashboard',
  description: 'SEO title'
}

export default function Mainpage() {
  return (
    <div className="text-black p-2">
      <h1 className="mt-2 text-3xl">Dashboard</h1>
      <span className="text-xl">Información general</span>
      <WidgetGrid/>
    </div>
  )
}
