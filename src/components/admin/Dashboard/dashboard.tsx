import React from "react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import TinyLineCharts from "@/components/Charts/TinyLineCharts";
import BarComponent from "@/components/Charts/BarChart";

export default function Dashboard() {
  return (
    <div className="p-8 space-y-10">
      {/* Greeting */}
      <div>
        <p className="text-gray-600 text-2xl font-medium">
          Hi Graham, Good Morning
        </p>
        <p className="text-gray-500 mt-2">
          Your dashboard gives you views of key performance or business
          processes.
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Sales */}
        <KPICard
          title="Total Sales"
          value="31.50"
          percent={83}
          bgColor="bg-blue-200"
        />

        {/* Total Cost */}
        <KPICard
          title="Total Cost"
          value="$ 4598"
          percent={73}
          bgColor="bg-pink-300"
        />

        {/* Product Sold */}
        <KPICard
          title="Product Sold"
          value="4589 M"
          percent={75}
          bgColor="bg-green-200"
        />
      </div>

      {/* Overview + Revenue vs Cost */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-4">
          <HeaderWithSelect title="Overview" />
          <div className="mt-4">{/* Add your chart here */}</div>
        </Card>

        <Card className="p-4">
          <HeaderWithSelect title="Revenue vs Cost" />
          <BarComponent />
        </Card>
      </div>

      {/* Top Products + Best Items */}
      <div className="grid grid-cols-1 xl:grid-cols-[2fr,1fr] gap-6">
        {/* Top Products */}
        <Card className="p-4">
          <HeaderWithSelect title="Top Products" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
            <ProductStatCard />
            <ProductStatCard />
            <ProductStatCard />
          </div>
        </Card>

        {/* Best Item All Time */}
        <div className="space-y-6">
          <h2 className="text-2xl font-medium">Best Item All Time</h2>

          <BestItemCard
            title="Coffee Beans Packet"
            sold="45,897"
            earned="$45.89 M"
            color="bg-pink-300"
          />

          <BestItemCard
            title="Bottle Cup Set"
            sold="44,359"
            earned="$45.50 M"
            color="bg-violet-200"
          />
        </div>
      </div>

      {/* Expenses + Another chart */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr,2fr] gap-6">
        <div className="space-y-6">
          <Card className="p-4">
            <HeaderWithSelect title="Expenses" />
            <TinyLineCharts />
          </Card>

          <Card className="p-4">
            <HeaderWithSelect title="Expenses" />
            <TinyLineCharts />
          </Card>
        </div>

        <Card className="p-4">
          <HeaderWithSelect title="Top Products" />
          {/* Add a chart or table here */}
        </Card>
      </div>
    </div>
  );
}

function KPICard({ title, value, percent, bgColor }: any) {
  return (
    <Card className="p-4 flex items-center gap-4 h-36">
      <div
        className={`h-20 w-20 rounded-md ${bgColor} flex items-center justify-center`}
      >
        <img
          src="https://github.com/shadcn.png"
          className="h-14 w-14 rounded-md object-cover"
          alt="icon"
        />
      </div>

      <div className="flex flex-col">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-semibold">{value}</p>
        <Progress value={percent} className="h-2 mt-2" />
      </div>
    </Card>
  );
}

function HeaderWithSelect({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between border-b pb-3">
      <p className="text-lg font-medium">{title}</p>
      <Select>
        <SelectTrigger className="w-32 text-sm">
          <SelectValue placeholder="This Month" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="year">Year</SelectItem>
          <SelectItem value="month">Month</SelectItem>
          <SelectItem value="week">Week</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function ProductStatCard() {
  return (
    <Card className="p-4 flex flex-col gap-4">
      <div className="h-36 w-full bg-green-200 rounded-md flex items-center justify-center">
        <img
          src="https://github.com/shadcn.png"
          className="h-28 w-28 object-cover"
          alt="Top Product"
        />
      </div>
      <p className="text-xl font-medium">Product Sold</p>
      <p className="text-gray-500">458 items</p>
    </Card>
  );
}

function BestItemCard({ title, sold, earned, color }: any) {
  return (
    <Card className="p-4 flex items-center gap-4">
      <div
        className={`h-24 w-24 ${color} rounded-md flex items-center justify-center`}
      >
        <img
          src="https://github.com/shadcn.png"
          className="h-16 w-16 object-cover"
          alt="best item"
        />
      </div>

      <div className="flex flex-col space-y-1">
        <p className="text-gray-600 font-medium text-lg">{title}</p>
        <p className="text-sm text-gray-500">Total Sold: {sold}</p>
        <p className="text-sm text-gray-500">Total Earned: {earned}</p>
      </div>
    </Card>
  );
}
