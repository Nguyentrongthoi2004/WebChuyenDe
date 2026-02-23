'use client'

import { useState, useMemo } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { FileDown, Save } from "lucide-react"

export default function QuotePage() {
  // Customer Details
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')

  // Product Inputs
  const [productType, setProductType] = useState('window-2')
  const [length, setLength] = useState<string>('')
  const [width, setWidth] = useState<string>('')

  // Material Selectors
  const [aluminumType, setAluminumType] = useState('xingfa')
  const [glassType, setGlassType] = useState('tempered-8mm')

  // Pricing Logic (Dummy)
  const productTypes = {
    'window-2': { name: 'Cửa sổ 2 cánh', basePrice: 1500000 },
    'window-4': { name: 'Cửa sổ 4 cánh', basePrice: 1600000 },
    'door-1': { name: 'Cửa đi 1 cánh', basePrice: 1800000 },
    'door-2': { name: 'Cửa đi 2 cánh', basePrice: 1900000 },
    'kitchen-cabinet': { name: 'Tủ bếp', basePrice: 2500000 },
  }

  const aluminumTypes = {
    'xingfa': { name: 'Nhôm Xingfa Quảng Đông', multiplier: 1.2 },
    'viet-phap': { name: 'Nhôm Việt Pháp', multiplier: 1.0 },
    'pma': { name: 'Nhôm PMA', multiplier: 0.9 },
  }

  const glassTypes = {
    'tempered-8mm': { name: 'Kính cường lực 8mm', pricePerM2: 350000 },
    'tempered-10mm': { name: 'Kính cường lực 10mm', pricePerM2: 450000 },
    'safety-638': { name: 'Kính an toàn 6.38mm', pricePerM2: 280000 },
  }

  const calculateQuote = useMemo(() => {
    const l = parseFloat(length) || 0
    const w = parseFloat(width) || 0
    const area = (l * w) / 1000000 // Convert mm^2 to m^2

    const basePrice = productTypes[productType as keyof typeof productTypes].basePrice
    const aluMultiplier = aluminumTypes[aluminumType as keyof typeof aluminumTypes].multiplier
    const glassPrice = glassTypes[glassType as keyof typeof glassTypes].pricePerM2

    // Formula: Area * (Base Price * Aluminum Multiplier + Glass Price)
    // This is a simplified formula for demonstration
    const unitPrice = (basePrice * aluMultiplier) + glassPrice
    const estimatedCost = area * unitPrice

    return {
      area: area.toFixed(2),
      unitPrice,
      estimatedCost,
      productName: productTypes[productType as keyof typeof productTypes].name,
      aluminumName: aluminumTypes[aluminumType as keyof typeof aluminumTypes].name,
      glassName: glassTypes[glassType as keyof typeof glassTypes].name,
    }
  }, [length, width, productType, aluminumType, glassType])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount)
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Tạo Báo Giá Mới</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Data Entry */}
        <div className="lg:col-span-2 space-y-6">

          {/* Customer Details */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Thông Tin Khách Hàng</CardTitle>
              <CardDescription>Nhập thông tin liên hệ của khách hàng</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customerName">Tên Khách Hàng</Label>
                  <Input
                    id="customerName"
                    placeholder="Nguyễn Văn A"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerPhone">Số Điện Thoại</Label>
                  <Input
                    id="customerPhone"
                    placeholder="0912 345 678"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Product Configuration */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Cấu Hình Sản Phẩm</CardTitle>
              <CardDescription>Chọn loại cửa và kích thước</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Loại Sản Phẩm</Label>
                <Select value={productType} onValueChange={setProductType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn loại cửa" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(productTypes).map(([key, type]) => (
                      <SelectItem key={key} value={key}>{type.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="length">Chiều Dài (mm)</Label>
                  <Input
                    id="length"
                    type="number"
                    placeholder="2000"
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="width">Chiều Rộng (mm)</Label>
                  <Input
                    id="width"
                    type="number"
                    placeholder="1200"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Material Selection */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Chọn Vật Tư</CardTitle>
              <CardDescription>Chọn loại nhôm và kính</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Loại Nhôm</Label>
                  <Select value={aluminumType} onValueChange={setAluminumType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn loại nhôm" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(aluminumTypes).map(([key, type]) => (
                        <SelectItem key={key} value={key}>{type.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Loại Kính</Label>
                  <Select value={glassType} onValueChange={setGlassType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn loại kính" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(glassTypes).map(([key, type]) => (
                        <SelectItem key={key} value={key}>{type.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Right Column: Summary & Actions */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6 border-slate-200 shadow-md bg-slate-50">
            <CardHeader className="bg-slate-900 text-white rounded-t-lg">
              <CardTitle>Tổng Quan Báo Giá</CardTitle>
              <CardDescription className="text-slate-300">Xem trước chi phí ước tính</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Khách hàng:</span>
                  <span className="font-medium">{customerName || '---'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Sản phẩm:</span>
                  <span className="font-medium text-right">{calculateQuote.productName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Diện tích:</span>
                  <span className="font-medium">{calculateQuote.area} m²</span>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                 <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Vật liệu nhôm:</span>
                  <span className="font-medium text-right">{calculateQuote.aluminumName}</span>
                </div>
                 <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Loại kính:</span>
                  <span className="font-medium text-right">{calculateQuote.glassName}</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between items-center pt-2">
                <span className="text-lg font-semibold">Tổng Tiền:</span>
                <span className="text-2xl font-bold text-slate-900">
                  {formatCurrency(calculateQuote.estimatedCost)}
                </span>
              </div>

            </CardContent>
            <CardFooter className="flex flex-col gap-3 pb-6">
              <Button className="w-full bg-slate-900 hover:bg-slate-800 h-12 text-md">
                <Save className="mr-2 h-4 w-4" /> Lưu Báo Giá & Xuất PDF
              </Button>
              <Button variant="outline" className="w-full">
                <FileDown className="mr-2 h-4 w-4" /> Chỉ Xuất File Nháp
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
