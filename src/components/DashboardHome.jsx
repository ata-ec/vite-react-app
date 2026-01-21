// import { useNavigate } from "react-router-dom";
import  StatsCards  from "./StatsCards";
import  QuickActions  from "./QuickActions";
import { Shield } from 'lucide-react';

export default function DashboardHome() {
 

  return (
    <>
      
      <div className="">
        {/* Title */}
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <span className="px-2 py-1 text-xs font-semibold bg-red-100 text-red-600 rounded-full">
            Administrator
          </span>
        </div>
        <p className="text-gray-500 mt-1">
          Full system access – Manage all library operations
        </p>

        {/* Alert  mt-4 p-4 border border-red-200 bg-red-50 rounded-lg text-red-700"*/}
        <div className="rounded-lg border mt-6 shadow-sm border-red-200 border-e-red-50">
          <div className="p-6">
            <div className="flex items-center space-x-3">                    
              <Shield className="w-10 h-10 text-red-600 stroke-1" />
              <div>
                <h3 className="font-semibold text-red-900">Administrator Access</h3>
                <p className="text-sm text-red-700">You have full privileges including delete operations, genre management, and staff administration.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <StatsCards />

        {/* Actions */}
        <QuickActions />

        {/* Placeholder */}
        <div className="mt-8 p-6 bg-white border rounded-lg">
          <h2 className="font-semibold text-lg">Recent Activity</h2>
          <p className="text-gray-500">System-wide borrow and return operations</p>
          <p className="text-gray-400 mt-2">No recent activity...</p>
        </div>
      </div>
    </>
  );
}
