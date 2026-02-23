'use client'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, X } from 'lucide-react'

interface FiltersProps {
  filters: {
    phone: string
    status: string
    dateFrom: string
    dateTo: string
  }
  onFiltersChange: (filters: {
    phone: string
    status: string
    dateFrom: string
    dateTo: string
  }) => void
}

export function OrdersFilters({ filters, onFiltersChange }: FiltersProps) {
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ ...filters, phone: e.target.value })
  }

  const handleStatusChange = (value: string) => {
    onFiltersChange({ ...filters, status: value })
  }

  const handleDateFromChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ ...filters, dateFrom: e.target.value })
  }

  const handleDateToChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ ...filters, dateTo: e.target.value })
  }

  const handleReset = () => {
    onFiltersChange({
      phone: '',
      status: 'all',
      dateFrom: '',
      dateTo: '',
    })
  }

  const hasActiveFilters =
    filters.phone || filters.status !== 'all' || filters.dateFrom || filters.dateTo

  return (
    <div className="bg-white border border-border rounded-lg p-4 md:p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
        {/* Phone Search */}
        <div className="relative lg:col-span-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm số điện thoại"
            value={filters.phone}
            onChange={handlePhoneChange}
            className="pl-10 h-10 text-sm"
          />
        </div>

        {/* Date From */}
        <div className="lg:col-span-1">
          <Input
            type="date"
            value={filters.dateFrom}
            onChange={handleDateFromChange}
            className="h-10 text-sm"
          />
        </div>

        {/* Date To */}
        <div className="lg:col-span-1">
          <Input
            type="date"
            value={filters.dateTo}
            onChange={handleDateToChange}
            className="h-10 text-sm"
          />
        </div>

        {/* Status Filter */}
        <div className="lg:col-span-1">
          <Select value={filters.status} onValueChange={handleStatusChange}>
            <SelectTrigger className="h-10 text-sm">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả trạng thái</SelectItem>
              <SelectItem value="pending">Chờ báo giá</SelectItem>
              <SelectItem value="in_production">Đang sản xuất</SelectItem>
              <SelectItem value="completed">Hoàn thành</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Reset Button */}
        <div className="lg:col-span-1">
          <Button
            variant="outline"
            onClick={handleReset}
            disabled={!hasActiveFilters}
            className="w-full h-10 text-sm"
          >
            <X className="h-4 w-4 mr-2" />
            Xóa bộ lọc
          </Button>
        </div>
      </div>
    </div>
  )
}
