'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileDown, MessageCircle } from 'lucide-react'
import type { QuoteData } from '@/app/quote/new/page'

interface QuoteSummaryProps {
  quoteData: QuoteData
}

// Pricing constants
const PRICING = {
  aluminum: {
    xingfa: 450000, // VND per sqm
    pma: 480000,
    aptek: 420000,
    norsk: 500000,
  },
  glass: {
    '8mm-tempered': 250000, // VND per sqm
    '10mm-tempered': 320000,
    '12mm-tempered': 400000,
    '5mm-clear': 150000,
    reflective: 600000,
  },
  labor: 150000, // VND per item
}

export function QuoteSummary({ quoteData }: QuoteSummaryProps) {
  const calculateItemCost = (item: QuoteData['items'][0]) => {
    if (item.width === 0 || item.height === 0) return { aluminum: 0, glass: 0, labor: PRICING.labor }

    // Convert mm to meters and calculate area
    const widthM = item.width / 1000
    const heightM = item.height / 1000
    const area = widthM * heightM

    // Calculate aluminum cost
    const aluminumPrice = PRICING.aluminum[item.aluminumBrand as keyof typeof PRICING.aluminum] || 450000
    const aluminumCost = area * aluminumPrice

    // Calculate glass cost
    const glassPrice = PRICING.glass[item.glassType as keyof typeof PRICING.glass] || 250000
    const glassCost = area * glassPrice

    // Labor cost per item
    const laborCost = PRICING.labor

    return {
      aluminum: aluminumCost,
      glass: glassCost,
      labor: laborCost,
      aluminumArea: area,
      glassArea: area,
    }
  }

  const calculateTotals = () => {
    let totalAluminum = 0
    let totalGlass = 0
    let totalLabor = 0
    let totalAluminumArea = 0
    let totalGlassArea = 0

    quoteData.items.forEach((item) => {
      const costs = calculateItemCost(item)
      totalAluminum += costs.aluminum
      totalGlass += costs.glass
      totalLabor += costs.labor
      totalAluminumArea += costs.aluminumArea
      totalGlassArea += costs.glassArea
    })

    const subtotal = totalAluminum + totalGlass + totalLabor
    const vat = subtotal * 0.1 // 10% VAT
    const total = subtotal + vat

    return {
      itemCount: quoteData.items.length,
      totalAluminum,
      totalGlass,
      totalLabor,
      totalAluminumArea,
      totalGlassArea,
      subtotal,
      vat,
      total,
    }
  }

  const totals = calculateTotals()

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatArea = (value: number) => {
    return value.toFixed(2)
  }

  const isValidQuote = quoteData.customerName && quoteData.items.length > 0

  return (
    <div className="space-y-4">
      {/* Summary Card */}
      <Card className="p-6 bg-white border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-6">
          Tóm Tắt Báo Giá
        </h2>

        {totals.itemCount === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground text-sm">
              Thêm sản phẩm để xem tóm tắt báo giá
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Item Count */}
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <p className="text-sm text-muted-foreground">Số sản phẩm</p>
              <p className="text-sm font-semibold text-foreground">
                {totals.itemCount}
              </p>
            </div>

            {/* Aluminum Details */}
            <div className="space-y-2 pb-4 border-b border-border">
              <p className="text-xs font-medium text-foreground uppercase tracking-wide">
                Nhôm
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Diện tích: {formatArea(totals.totalAluminumArea)} m²
                </span>
                <span className="text-xs text-foreground font-medium">
                  {formatCurrency(totals.totalAluminum)}
                </span>
              </div>
            </div>

            {/* Glass Details */}
            <div className="space-y-2 pb-4 border-b border-border">
              <p className="text-xs font-medium text-foreground uppercase tracking-wide">
                Kính
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Diện tích: {formatArea(totals.totalGlassArea)} m²
                </span>
                <span className="text-xs text-foreground font-medium">
                  {formatCurrency(totals.totalGlass)}
                </span>
              </div>
            </div>

            {/* Labor */}
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <p className="text-xs text-muted-foreground">Lao động</p>
              <p className="text-xs text-foreground font-medium">
                {formatCurrency(totals.totalLabor)}
              </p>
            </div>

            {/* Subtotal */}
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <p className="text-sm text-foreground font-medium">Cộng</p>
              <p className="text-sm text-foreground font-semibold">
                {formatCurrency(totals.subtotal)}
              </p>
            </div>

            {/* VAT */}
            <div className="flex items-center justify-between pb-6 border-b border-border">
              <p className="text-xs text-muted-foreground">VAT (10%)</p>
              <p className="text-xs text-muted-foreground">
                {formatCurrency(totals.vat)}
              </p>
            </div>

            {/* Grand Total */}
            <div className="bg-primary/5 rounded-lg p-4 mb-6">
              <p className="text-xs text-primary uppercase font-semibold tracking-wide mb-2">
                Tổng Cộng
              </p>
              <p className="text-3xl font-bold text-primary">
                {formatCurrency(totals.total)}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                disabled={!isValidQuote}
                onClick={() => {
                  // Handle save order
                  console.log('Saving quote:', quoteData)
                }}
              >
                Lưu Đơn Hàng
              </Button>
              <Button
                variant="outline"
                className="w-full border-border text-foreground hover:bg-muted font-semibold"
                disabled={!isValidQuote}
                onClick={() => {
                  // Handle export PDF/Zalo
                  console.log('Exporting quote:', quoteData)
                }}
              >
                <FileDown className="w-4 h-4 mr-2" />
                Xuất PDF / Zalo
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Info Card */}
      <Card className="p-4 bg-primary/5 border border-primary/20">
        <p className="text-xs text-primary/80">
          💡 Báo giá sẽ được cập nhật tự động khi bạn thay đổi thông số sản phẩm.
        </p>
      </Card>
    </div>
  )
}
