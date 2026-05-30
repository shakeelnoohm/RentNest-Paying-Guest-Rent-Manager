"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface OccupancyChartProps {
  occupancyRate: number;
  totalRooms: number;
  occupiedRooms: number;
}

export function OccupancyChart({ occupancyRate, totalRooms, occupiedRooms }: OccupancyChartProps) {
  const vacant = totalRooms - occupiedRooms;
  const data = [
    { name: "Occupied", value: occupiedRooms, color: "#6366f1" },
    { name: "Vacant", value: vacant, color: "#e5e7eb" },
  ];

  return (
    <Card className="border">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Room Occupancy</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-6">
          <div className="relative w-40 h-40 flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="value" strokeWidth={0}>
                  {data.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [value, "Rooms"]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-gray-900">{occupancyRate}%</span>
              <span className="text-xs text-gray-500">Occupied</span>
            </div>
          </div>
          <div className="space-y-3 flex-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="text-sm text-gray-600">Occupied</span>
              </div>
              <span className="font-semibold text-gray-900">{occupiedRooms}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-200" />
                <span className="text-sm text-gray-600">Vacant</span>
              </div>
              <span className="font-semibold text-gray-900">{vacant}</span>
            </div>
            <div className="flex items-center justify-between border-t pt-2">
              <span className="text-sm text-gray-600">Total Rooms</span>
              <span className="font-semibold text-gray-900">{totalRooms}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
