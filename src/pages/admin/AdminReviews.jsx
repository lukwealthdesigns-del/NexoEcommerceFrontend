import { confirmDialog } from '../../lib/dialog';
import PageSkeleton from '../../components/ui/PageSkeleton';
                  
                  
                  
                
          

import React, { useState, useEffect } from 'react';
import { Star, Trash2, RefreshCw, Search } from 'lucide-react';
import adminService from '../../services/admin';
import { formatDate } from '../../utils/formatters';
import toast from 'react-hot-toast';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    loadReviews();
  }, [currentPage]);

  const loadReviews = async () => {
    setLoading(true);
    try {
      const data = await adminService.getAllReviews({ 
        page: currentPage, 
        limit: itemsPerPage 
      });
      setReviews(data.reviews || []);
      setTotalPages(data.total_pages || 1);
    } catch (error) {
      console.error('Failed to load reviews:', error);
      setReviews([]);
      toast.error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!await confirmDialog('Are you sure you want to delete this review?')) return;
    
    try {
      await adminService.deleteReview(reviewId);
      toast.success('Review deleted successfully');
      loadReviews();
    } catch (error) {
      toast.error('Failed to delete review');
    }
  };

  const filteredReviews = Array.isArray(reviews) ? reviews.filter(review =>
    review.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    review.user_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    review.product_title?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  if (loading) {
    return <PageSkeleton />;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reviews Management</h1>
        <button aria-label="Refresh" 
          onClick={loadReviews}
          className="p-2 border rounded-lg hover:bg-gray-50"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 dark:text-gray-400" />
          <input aria-label="Search reviews..."
            type="text"
            placeholder="Search reviews..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-orange"
          />
        </div>
      </div>

      {/* Reviews Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="text-left py-3 px-4">Product</th>
              <th className="text-left py-3 px-4">User</th>
              <th className="text-left py-3 px-4">Rating</th>
              <th className="text-left py-3 px-4">Review</th>
              <th className="text-left py-3 px-4">Date</th>
              <th className="text-left py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredReviews.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-8 text-gray-500">
                  No reviews found
                </td>
              </tr>
            ) : (
              filteredReviews.map((review) => (
                <tr key={review.id} className="border-t">
                  <td className="py-3 px-4">{review.product_title}</td>
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium">{review.user_name}</p>
                      <p className="text-xs text-gray-500">{review.user_email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      {renderStars(review.rating)}
                      <span className="ml-2 text-sm">({review.rating})</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <p className="max-w-md truncate">{review.content}</p>
                  </td>
                  <td className="py-3 px-4 text-sm">{formatDate(review.created_at)}</td>
                  <td className="py-3 px-4">
                    <button aria-label="Delete"
                      onClick={() => handleDeleteReview(review.id)}
                      className="p-1 text-red-500 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-6">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded-lg disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminReviews;
