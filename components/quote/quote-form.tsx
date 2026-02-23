'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, Trash2 } from 'lucide-react'
import type { QuoteData, QuoteItem } from '@/app/quote/new/page'

interface QuoteFormProps {
  onDataChange: (data: QuoteData) => void
}

const PRODUCT_CATEGORIES = [
  { value: 'door-4-panel', label: 'Cửa đi 4 cánh' },
  { value: 'kitchen-cabinet', label: 'Tủ bếp' },
  { value: 'sliding-door', label: 'Cửa trượt' },
  { value: 'window', label: 'Cửa sổ' },
  { value: 'partition', label: 'Vách ngăn' },
]

const ALUMINUM_BRANDS = [
  { value: 'xingfa', label: 'Xingfa' },
  { value: 'pma', label: 'PMA' },
  { value: 'aptek', label: 'Aptek' },
  { value: 'norsk', label: 'Norsk' },
]

const GLASS_TYPES = [
  { value: '8mm-tempered', label: '8mm Tempered' },
  { value: '10mm-tempered', label: '10mm Tempered' },
  { value: '12mm-tempered', label: '12mm Tempered' },
  { value: '5mm-clear', label: '5mm Clear' },
  { value: 'reflective', label: 'Reflective' },
]

export function QuoteForm({ onDataChange }: QuoteFormProps) {
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')
  const [items, setItems] = useState<QuoteItem[]>([])

  const updateData = (updates: Partial<QuoteData>) => {
    const newData: QuoteData = {
      customerName: updates.customerName ?? customerName,
      customerPhone: updates.customerPhone ?? customerPhone,
      customerAddress: updates.customerAddress ?? customerAddress,
      items: updates.items ?? items,
    }
    onDataChange(newData)
  }

  const handleAddItem = () => {
    const newItem: QuoteItem = {
      id: Date.now().toString(),
      category: 'door-4-panel',
      width: 0,
      height: 0,
      aluminumBrand: 'xingfa',
      glassType: '8mm-tempered',
    }
    const newItems = [...items, newItem]
    setItems(newItems)
    updateData({ items: newItems })
  }

  const handleDeleteItem = (id: string) => {
    const newItems = items.filter((item) => item.id !== id)
    setItems(newItems)
    updateData({ items: newItems })
  }

  const handleItemChange = (id: string, field: keyof Omit<QuoteItem, 'id'>, value: any) => {
    const newItems = items.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    )
    setItems(newItems)
    updateData({ items: newItems })
  }

  const handleCustomerChange = (field: 'customerName' | 'customerPhone' | 'customerAddress', value: string) => {
    if (field === 'customerName') setCustomerName(value)
    if (field === 'customerPhone') setCustomerPhone(value)
    if (field === 'customerAddress') setCustomerAddress(value)
    updateData({ [field]: value })
  }

  return (
    <div className="space-y-6">
      {/* Customer Information Section */}
      <Card className="p-6 bg-white border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Thông Tin Khách Hàng
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">
              Tên Khách Hàng
            </label>
            <Input
              type="text"
              placeholder="Nhập tên khách hàng"
              value={customerName}
              onChange={(e) => handleCustomerChange('customerName', e.target.value)}
              className="bg-white text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">
              Số Điện Thoại
            </label>
            <Input
              type="tel"
              placeholder="+84 xxx xxxx xxxx"
              value={customerPhone}
              onChange={(e) => handleCustomerChange('customerPhone', e.target.value)}
              className="bg-white text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="block text-sm font-medium text-foreground">
              Địa Chỉ
            </label>
            <Input
              type="text"
              placeholder="Nhập địa chỉ đầy đủ"
              value={customerAddress}
              onChange={(e) => handleCustomerChange('customerAddress', e.target.value)}
              className="bg-white text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>
      </Card>

      {/* Product Specifications Section */}
      <Card className="p-6 bg-white border border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">
            Đặc Tính Sản Phẩm
          </h2>
          <Button
            onClick={handleAddItem}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
            size="sm"
          >
            <Plus className="w-4 h-4" />
            Thêm Sản Phẩm
          </Button>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">
              Chưa có sản phẩm nào. Nhấp "Thêm Sản Phẩm" để bắt đầu.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="p-4 border border-border rounded-lg bg-gray-50 space-y-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-foreground">
                    Sản Phẩm #{index + 1}
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteItem(item.id)}
                    className="text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Category */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-foreground">
                      Loại Sản Phẩm
                    </label>
                    <Select
                      value={item.category}
                      onValueChange={(value) =>
                        handleItemChange(item.id, 'category', value)
                      }
                    >
                      <SelectTrigger className="bg-white text-foreground border border-input">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {PRODUCT_CATEGORIES.map((cat) => (
                          <SelectItem key={cat.value} value={cat.value}>
                            {cat.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Aluminum Brand */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-foreground">
                      Nhãn Hiệu Nhôm
                    </label>
                    <Select
                      value={item.aluminumBrand}
                      onValueChange={(value) =>
                        handleItemChange(item.id, 'aluminumBrand', value)
                      }
                    >
                      <SelectTrigger className="bg-white text-foreground border border-input">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ALUMINUM_BRANDS.map((brand) => (
                          <SelectItem key={brand.value} value={brand.value}>
                            {brand.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Width */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-foreground">
                      Chiều Rộng (mm)
                    </label>
                    <Input
                      type="number"
                      placeholder="Ví dụ: 800"
                      value={item.width || ''}
                      onChange={(e) =>
                        handleItemChange(
                          item.id,
                          'width',
                          e.target.value ? parseInt(e.target.value) : 0
                        )
                      }
                      className="bg-white text-foreground text-lg font-semibold placeholder:text-muted-foreground"
                    />
                  </div>

                  {/* Height */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-foreground">
                      Chiều Cao (mm)
                    </label>
                    <Input
                      type="number"
                      placeholder="Ví dụ: 2000"
                      value={item.height || ''}
                      onChange={(e) =>
                        handleItemChange(
                          item.id,
                          'height',
                          e.target.value ? parseInt(e.target.value) : 0
                        )
                      }
                      className="bg-white text-foreground text-lg font-semibold placeholder:text-muted-foreground"
                    />
                  </div>

                  {/* Glass Type */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="block text-sm font-medium text-foreground">
                      Loại Kính
                    </label>
                    <Select
                      value={item.glassType}
                      onValueChange={(value) =>
                        handleItemChange(item.id, 'glassType', value)
                      }
                    >
                      <SelectTrigger className="bg-white text-foreground border border-input">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {GLASS_TYPES.map((glass) => (
                          <SelectItem key={glass.value} value={glass.value}>
                            {glass.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
