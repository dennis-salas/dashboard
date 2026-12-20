'use client'
import { useAppSelector } from '@/src/store'
import { SimpleWidget } from './SimpleWidget'
import { IoCartOutline } from 'react-icons/io5'

export const WidgetGrid = () => {
    const count = useAppSelector((state) => state.counter.count)
  return (
    <div className="flex flex-wrap p-2">
        <SimpleWidget
        label={'Contador'}
        title={count.toString()}
        subTitle={'Productos Agregados'}
        icon={<IoCartOutline size={70} className='text-blue-600'/>}
        href='/dashboard/counter'
        />
      </div>
  )
}
