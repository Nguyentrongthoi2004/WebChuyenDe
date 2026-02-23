'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'

interface CuttingItem {
  id: string
  orderId: string
  customerName: string
  productType: string
  width: number
  height: number
  material: string
  quantity: number
  completed: boolean
}

export function WorkerCuttingList() {
  const [items, setItems] = useState<CuttingItem[]>([
    {
      id: '1',
      orderId: 'ORD-001',
      customerName: 'Công ty Xây dựng ABC',
      productType: 'Cửa đi 4 cánh',
      width: 1200,
      height: 2400,
      material: 'Xingfa',
      quantity: 2,
      completed: false,
    },
    {
      id: '2',
      orderId: 'ORD-001',
      customerName: 'Công ty Xây dựng ABC',
      productType: 'Cửa đi 4 cánh',
      width: 1200,
      height: 2400,
      material: 'Xingfa',
      quantity: 2,
      completed: false,
    },
    {
      id: '3',
      orderId: 'ORD-002',
      customerName: 'Nhà hàng Sao Vàng',
      productType: 'Tủ bếp',
      width: 1800,
      height: 1000,
      material: 'PMA',
      quantity: 1,
      completed: true,
    },
    {
      id: '4',
      orderId: 'ORD-003',
      customerName: 'Văn phòng Tín Đạt',
      productType: 'Vách kính văn phòng',
      width: 2400,
      height: 1200,
      material: 'Aptek',
      quantity: 3,
      completed: false,
    },
    {
      id: '5',
      orderId: 'ORD-003',
      customerName: 'Văn phòng Tín Đạt',
      productType: 'Vách kính văn phòng',
      width: 1600,
      height: 1200,
      material: 'Aptek',
      quantity: 3,
      completed: false,
    },
  ])

  const toggleComplete = (id: string) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ))
  }

  const pendingCount = items.filter(item => !item.completed).length
  const completedCount = items.filter(item => item.completed).length

  return (
    <div className="w-full min-h-screen bg-white p-4 sm:p-6">
      {/* Mobile-friendly header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-black mb-1">
            Bản vẽ cắt
          </h1>
          <p className="text-sm text-gray-600">
            {pendingCount} chờ cắt • {completedCount} hoàn thành
          </p>
        </div>
      </div>

      {/* Cutting items list */}
      <div className="space-y-4">
        {items.map(item => (
          <Card
            key={item.id}
            className={`p-4 sm:p-6 border-2 transition-all ${
              item.completed
                ? 'border-gray-200 bg-gray-50 opacity-70'
                : 'border-gray-300 bg-white'
            }`}
          >
            {/* Order and customer info */}
            <div className="mb-4">
              <p className="text-xs sm:text-sm text-gray-500 font-medium mb-1">
                {item.orderId} • {item.customerName}
              </p>
              <p className="text-sm sm:text-base text-gray-700 font-medium">
                {item.productType}
              </p>
            </div>

            {/* Main dimension display */}
            <div className="bg-gray-100 rounded-lg p-4 sm:p-6 mb-6 border-2 border-gray-200">
              <div className="text-center">
                <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-wide mb-2">
                  Kích thước (Rộng x Cao)
                </p>
                <p className="text-4xl sm:text-5xl font-bold text-black leading-tight">
                  {item.width}
                  <span className="text-lg sm:text-2xl font-semibold">mm</span>
                  {' × '}
                  {item.height}
                  <span className="text-lg sm:text-2xl font-semibold">mm</span>
                </p>
              </div>
            </div>

            {/* Material and quantity info */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center">
                <p className="text-xs text-gray-600 uppercase mb-1 font-semibold">
                  Vật liệu
                </p>
                <p className="text-base sm:text-lg font-bold text-black">
                  {item.material}
                </p>
              </div>
              <div className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center">
                <p className="text-xs text-gray-600 uppercase mb-1 font-semibold">
                  Số lượng
                </p>
                <p className="text-base sm:text-lg font-bold text-black">
                  {item.quantity}
                </p>
              </div>
            </div>

            {/* Large checkbox button */}
            <button
              onClick={() => toggleComplete(item.id)}
              className={`w-full h-16 sm:h-20 flex items-center justify-center gap-4 font-bold text-lg sm:text-xl rounded-lg border-3 transition-all active:scale-95 ${
                item.completed
                  ? 'bg-green-500 border-green-600 text-white'
                  : 'bg-white border-gray-800 text-black hover:bg-gray-50'
              }`}
            >
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10"
                fill={item.completed ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={item.completed ? 0 : 2}
                  d={
                    item.completed
                      ? 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
                      : 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
                  }
                />
              </svg>
              <span>{item.completed ? 'Hoàn thành' : 'Đã cắt'}</span>
            </button>
          </Card>
        ))}
      </div>

      {/* Empty state */}
      {items.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-lg font-semibold text-black mb-1">
            Không có công việc cắt
          </p>
          <p className="text-gray-600 text-sm">
            Tất cả các mục đã hoàn thành
          </p>
        </div>
      )}

      {/* Footer info */}
      <div className="mt-8 pt-6 border-t-2 border-gray-200">
        <p className="text-xs sm:text-sm text-gray-600 text-center">
          Cập nhật: {new Date().toLocaleString('vi-VN')}
        </p>
      </div>
    </div>
  )
}
