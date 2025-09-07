import {
    Package2,
    Users,
    BarChart3,
    DollarSign,
    ArrowRight,
    Search,
    ChevronDown,
    MoreHorizontal,
} from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { RecentSalesProps } from "@/types/products";
import { formatCurrency } from "./AnalyticsCard";
const RecentSales = ({ recentSales }: { recentSales: RecentSalesProps[] }) => {
    return (
        <div>
            <Card>
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle>Recent Sales</CardTitle>
                        <div className="flex gap-2">
                            <div className="relative">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
                                <Input placeholder="Search sales..." className="pl-8 w-64" />
                            </div>
                            <Button variant="outline">
                                Filter
                                <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                    <CardDescription>A list of your recent sales</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Customer</TableHead>
                                <TableHead>Product</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentSales.map((sale) => (
                                <TableRow key={sale.id}>
                                    <TableCell>
                                        <div>
                                            <div className="font-medium">{sale.customer}</div>
                                            <div className="text-sm text-gray-500">
                                                {sale.email}
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{sale.product}</TableCell>
                                    <TableCell>{sale.date}</TableCell>
                                    <TableCell>{formatCurrency(sale.amount)}</TableCell>
                                    <TableCell>
                                        <Badge
                                            className={
                                                sale.status === "Completed"
                                                    ? "bg-green-100 text-green-800 hover:bg-green-100"
                                                    : sale.status === "Processing"
                                                        ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                                                        : "bg-red-100 text-red-800 hover:bg-red-100"
                                            }
                                        >
                                            {sale.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem >View details</DropdownMenuItem>
                                                <DropdownMenuItem>Send invoice</DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem className="text-red-600">
                                                    Cancel order
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <div className="text-sm text-gray-500">Showing 5 recent sales</div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled>
                            Previous
                        </Button>
                        <Button variant="outline" size="sm">
                            Next
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </div>
    )
}

export default RecentSales
