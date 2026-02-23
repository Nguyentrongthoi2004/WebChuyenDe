import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  DollarSign,
  Clock,
  AlertTriangle,
  CheckCircle,
  Package
} from "lucide-react"

export default function DashboardPage() {
  // Dummy Data for Recent Orders
  const recentOrders = [
    {
      id: "ORD-001",
      customer: "Nguyen Van A",
      status: "Pending",
      date: "2024-05-20",
      amount: "15,000,000 VND",
    },
    {
      id: "ORD-002",
      customer: "Tran Thi B",
      status: "Processing",
      date: "2024-05-19",
      amount: "8,500,000 VND",
    },
    {
      id: "ORD-003",
      customer: "Le Van C",
      status: "Done",
      date: "2024-05-18",
      amount: "22,000,000 VND",
    },
    {
      id: "ORD-004",
      customer: "Pham Thi D",
      status: "Processing",
      date: "2024-05-18",
      amount: "5,000,000 VND",
    },
    {
      id: "ORD-005",
      customer: "Hoang Van E",
      status: "Done",
      date: "2024-05-17",
      amount: "12,000,000 VND",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
        return <Badge variant="outline" className="text-yellow-600 border-yellow-600 bg-yellow-50">Pending</Badge>
      case "Processing":
        return <Badge variant="outline" className="text-blue-600 border-blue-600 bg-blue-50">Processing</Badge>
      case "Done":
        return <Badge variant="outline" className="text-green-600 border-green-600 bg-green-50">Done</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h2>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Tổng doanh thu tháng
            </CardTitle>
            <DollarSign className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">452,300,000 VND</div>
            <p className="text-xs text-slate-500">
              +20.1% so với tháng trước
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Số đơn đang chờ
            </CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">23</div>
            <p className="text-xs text-slate-500">
              +4 đơn mới hôm nay
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Vật tư sắp hết
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">12</div>
            <p className="text-xs text-slate-500">
              Cần nhập kho ngay
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Đơn hoàn thành
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">573</div>
            <p className="text-xs text-slate-500">
              +12 đơn tuần này
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders Table */}
      <div className="grid gap-4 md:grid-cols-1">
        <Card className="bg-white border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-slate-900">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>{order.amount}</TableCell>
                    <TableCell className="text-right">
                      {getStatusBadge(order.status)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
