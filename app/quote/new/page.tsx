'use client'

import { useState } from 'react'
import { Layout } from '@/components/layout'
import { QuoteForm } from '@/components/quote/quote-form'
import { QuoteSummary } from '@/components/quote/quote-summary'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export interface QuoteItem {
  id: string
  category: string
  width: number
  height: number
  aluminumBrand: string
  glassType: string
}

export interface QuoteData {
  customerName: string
  customerPhone: string
  customerAddress: string
  items: QuoteItem[]
}

export default function CreateQuotePage() {
  const [quoteData, setQuoteData] = useState<QuoteData>({
    customerName: '',
    customerPhone: '',
    customerAddress: '',
    items: [],
  })

  const handleQuoteDataChange = (updatedData: QuoteData) => {
    setQuoteData(updatedData)
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Page Header */}
        <div className="bg-white border-b border-border px-4 lg:px-8 py-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-foreground hover:bg-muted">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl lg:text-3xl font-semibold text-foreground">
                Tạo Báo Giá
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Create a new quote for your customer
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Form */}
            <div className="lg:col-span-2">
              <QuoteForm onDataChange={handleQuoteDataChange} />
            </div>

            {/* Right Column - Summary (Sticky on Desktop) */}
            <div className="lg:sticky lg:top-24 lg:h-fit">
              <QuoteSummary quoteData={quoteData} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
