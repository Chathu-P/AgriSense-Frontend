import React, { useState } from "react";
import { Plus, Search, Filter, Warehouse } from "lucide-react";
import { useFarm } from "../context/FarmContext";
import { useNotification } from "../context/NotificationContext";
import PageHeader from "../components/common/PageHeader";
import FarmCard from "../components/common/FarmCard";
import AddFarmModal from "../components/farms/AddFarmModal";
import EditFarmModal from "../components/farms/EditFarmModal";
import ConfirmDialog from "../components/common/ConfirmDialog";
import EmptyState from "../components/common/EmptyState";
import LoadingState from "../components/common/LoadingState";

export const FarmsPage = () => {
  const { farms, deleteFarm, isLoading, loadError, refreshFarms } = useFarm();
  const { showToast } = useNotification();

  const [search, setSearch] = useState("");
  const [cropFilter, setCropFilter] = useState("All");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingFarm, setEditingFarm] = useState(null);
  const [deletingFarm, setDeletingFarm] = useState(null);

  // Filter farms by search and crop
  const filteredFarms = farms.filter((farm) => {
    const matchesSearch =
      farm.name.toLowerCase().includes(search.toLowerCase()) ||
      farm.location.toLowerCase().includes(search.toLowerCase()) ||
      farm.primaryCrop.toLowerCase().includes(search.toLowerCase());

    const matchesCrop =
      cropFilter === "All" ||
      farm.primaryCrop.toLowerCase() === cropFilter.toLowerCase();

    return matchesSearch && matchesCrop;
  });

  const uniqueCrops = ["All", ...new Set(farms.map((f) => f.primaryCrop))];

  const handleDeleteConfirm = async () => {
    if (!deletingFarm) return false;

    try {
      await deleteFarm(deletingFarm.id);
      showToast(`Farm "${deletingFarm.name}" removed successfully.`, "success");
      return true;
    } catch (error) {
      console.error("Failed to delete farm", error);
      showToast(
        error?.response?.data?.detail ||
          "Could not delete the farm. Please try again.",
        "error",
      );
      return false;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHeader
        title="My Farms"
        subtitle="Manage your agricultural parcels, monitor health indices, and configure local telemetry."
        actions={
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-agri-800 hover:bg-agri-900 active:scale-95 rounded-2xl shadow-sm transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            <span>Add Farm</span>
          </button>
        }
      />

      {/* Search and Filters Bar */}
      <div className="bg-white rounded-3xl border border-gray-100 p-4 sm:p-5 shadow-card flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search by name, location, or crop..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-600 transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <span className="text-xs font-semibold text-gray-400 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Crop:</span>
          </span>
          {uniqueCrops.map((crop) => (
            <button
              key={crop}
              type="button"
              onClick={() => setCropFilter(crop)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                cropFilter === crop
                  ? "bg-agri-800 text-white"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {crop}
            </button>
          ))}
        </div>
      </div>

      {/* Farms Grid */}
      {isLoading ? (
        <LoadingState message="Loading your farms..." />
      ) : loadError ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
        >
          <p>{loadError}</p>
          <button
            type="button"
            onClick={refreshFarms}
            className="mt-3 font-bold underline underline-offset-2"
          >
            Try again
          </button>
        </div>
      ) : filteredFarms.length === 0 ? (
        <EmptyState
          icon={Warehouse}
          title="No farms found"
          description="Try adjusting your search criteria or add a new agricultural parcel."
          action={
            <button
              type="button"
              onClick={() => setIsAddOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-agri-800 rounded-xl"
            >
              <Plus className="w-4 h-4" />
              <span>Add First Farm</span>
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFarms.map((farm) => (
            <FarmCard
              key={farm.id}
              farm={farm}
              onEdit={(f) => setEditingFarm(f)}
              onDelete={(f) => setDeletingFarm(f)}
            />
          ))}
        </div>
      )}

      {/* Add Farm Modal */}
      <AddFarmModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />

      {/* Edit Farm Modal */}
      <EditFarmModal
        isOpen={!!editingFarm}
        farm={editingFarm}
        onClose={() => setEditingFarm(null)}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deletingFarm}
        onClose={() => setDeletingFarm(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Farm Parcel"
        message={`Are you sure you want to permanently delete "${deletingFarm?.name}"?`}
        confirmText="Delete Farm"
        isDestructive
      />
    </div>
  );
};

export default FarmsPage;
