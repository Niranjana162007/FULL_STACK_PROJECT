import React, { useState, useEffect, useCallback, useRef } from 'react';
import { adminAPI } from '../utils/api';
import StatCard from '../components/StatCard';
import PriorityBadge from '../components/PriorityBadge';
import '../styles/AdminDashboard.css';

const TABS = ['Complaints', 'Users', 'Analytics'];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('Complaints');
  const [stats, setStats] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  // Resolve proof modal state
  const [resolveModal, setResolveModal] = useState(null); // { complaintId }
  const [proofImage, setProofImage] = useState(null);     // base64 string
  const [proofCaption, setProofCaption] = useState('');
  const [proofPreview, setProofPreview] = useState(null);
  const [resolving, setResolving] = useState(false);
  const fileInputRef = useRef();

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchDashboardData = useCallback(async () => {
    try {
      const res = await adminAPI.getDashboardStats();
      if (res.data.success) setStats(res.data.stats);
    } catch (err) {
      showToast('Failed to load dashboard stats', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchComplaints = useCallback(async () => {
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      if (priorityFilter) params.priority = priorityFilter;
      if (searchQuery) params.search = searchQuery;
      const res = await adminAPI.getAllComplaints(params);
      if (res.data.success) setComplaints(res.data.complaints);
    } catch (err) {
      showToast('Failed to load complaints', 'error');
    }
  }, [statusFilter, priorityFilter, searchQuery]);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await adminAPI.getAllUsers();
      if (res.data.success) setUsers(res.data.users);
    } catch (err) {
      showToast('Failed to load users', 'error');
    }
  }, []);

  useEffect(() => { fetchDashboardData(); }, [fetchDashboardData]);
  useEffect(() => { fetchComplaints(); }, [fetchComplaints]);
  useEffect(() => { if (activeTab === 'Users') fetchUsers(); }, [activeTab, fetchUsers]);

  // When status dropdown changes — intercept "Resolved"
  const handleStatusChange = (complaintId, newStatus) => {
    if (newStatus === 'Resolved') {
      setProofImage(null);
      setProofPreview(null);
      setProofCaption('');
      setResolveModal({ complaintId });
    } else {
      submitStatusUpdate(complaintId, newStatus);
    }
  };

  const submitStatusUpdate = async (complaintId, status, proofUrl = null, caption = null) => {
    try {
      await adminAPI.updateStatus(complaintId, status, undefined, proofUrl, caption);
      showToast('Status updated successfully');
      fetchComplaints();
      fetchDashboardData();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update status', 'error');
    }
  };

  const handleProofFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Image must be under 5MB', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setProofImage(ev.target.result);
      setProofPreview(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleResolveSubmit = async () => {
    if (!proofImage) {
      showToast('Please upload a proof photo', 'error');
      return;
    }
    setResolving(true);
    try {
      await submitStatusUpdate(resolveModal.complaintId, 'Resolved', proofImage, proofCaption);
      setResolveModal(null);
    } finally {
      setResolving(false);
    }
  };

  const handlePriorityChange = async (complaintId, newPriority) => {
    try {
      await adminAPI.updatePriority(complaintId, newPriority);
      showToast('Priority updated successfully');
      fetchComplaints();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update priority', 'error');
    }
  };

  const handleDelete = async (complaintId) => {
    if (!window.confirm('Delete this complaint? This cannot be undone.')) return;
    try {
      await adminAPI.deleteComplaint(complaintId);
      showToast('Complaint deleted');
      fetchComplaints();
      fetchDashboardData();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete', 'error');
    }
  };

  const handleToggleUser = async (userId) => {
    try {
      await adminAPI.toggleUserStatus(userId);
      showToast('User status updated');
      fetchUsers();
    } catch (err) {
      showToast('Failed to update user status', 'error');
    }
  };

  const handleExportCSV = () => {
    if (!complaints.length) { showToast('No complaints to export', 'error'); return; }
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Category', 'Location', 'Priority', 'Status', 'Date'];
    const rows = complaints.map(c => [
      c.complaintId, c.user?.name || c.name, c.user?.email || c.email,
      c.phone, c.category, c.location, c.priority, c.status, formatDate(c.createdAt)
    ]);
    const csv = [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `complaints_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV exported successfully');
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A';

  const getStatusClass = (status) => ({
    'Pending': 'status-pending',
    'Reviewing': 'status-reviewing',
    'In Progress': 'status-in-progress',
    'Resolved': 'status-resolved',
    'Rejected': 'status-rejected'
  }[status] || '');

  if (loading) {
    return (
      <div className="admin-dashboard">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading Dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === 'success' ? '✅' : '❌'} {toast.message}
        </div>
      )}

      <div className="container">
        <div className="dashboard-header fade-in">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage complaints, users, and monitor system analytics</p>
          </div>
          <div className="header-actions">
            <button className="btn btn-primary" onClick={handleExportCSV}>
              📥 Export CSV
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid fade-in">
          <StatCard icon="📊" value={stats?.totalComplaints || 0}      label="Total Complaints" color="#1B2A4E" />
          <StatCard icon="⏳" value={stats?.pendingComplaints || 0}    label="Pending"          color="#F59E0B" />
          <StatCard icon="🔄" value={stats?.inProgressComplaints || 0} label="In Progress"      color="#3B82F6" />
          <StatCard icon="✅" value={stats?.resolvedComplaints || 0}   label="Resolved"         color="#10B981" />
          <StatCard icon="🔴" value={stats?.highPriorityComplaints || 0} label="High Priority"  color="#EF4444" />
          <StatCard icon="👥" value={stats?.totalUsers || 0}           label="Total Users"      color="#8B5CF6" />
        </div>

        {/* Tabs */}
        <div className="tabs-container fade-in">
          {TABS.map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'Complaints' && '📋 '}
              {tab === 'Users' && '👥 '}
              {tab === 'Analytics' && '📈 '}
              {tab}
            </button>
          ))}
        </div>

        {/* COMPLAINTS TAB */}
        {activeTab === 'Complaints' && (
          <div className="tab-content fade-in">
            <div className="filters-section">
              <div className="search-bar">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search by ID, name, email, location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>
              <div className="filters-row">
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="filter-select">
                  <option value="">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Reviewing">Reviewing</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Rejected">Rejected</option>
                </select>
                <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="filter-select">
                  <option value="">All Priorities</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
                <button className="btn-clear" onClick={() => { setStatusFilter(''); setPriorityFilter(''); setSearchQuery(''); }}>
                  Clear Filters
                </button>
              </div>
            </div>

            <div className="complaints-section">
              <div className="section-header">
                <h3>All Complaints <span className="count-badge">{complaints.length}</span></h3>
              </div>
              <div className="table-container">
                <table className="complaints-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>User</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Priority</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.length === 0 ? (
                      <tr><td colSpan="8" className="empty-row">No complaints found</td></tr>
                    ) : (
                      complaints.map((c) => (
                        <tr key={c._id}>
                          <td><span className="complaint-id-cell">{c.complaintId}</span></td>
                          <td>
                            <div className="user-cell">
                              <span className="user-name">{c.user?.name || c.name}</span>
                              <span className="user-email">{c.user?.email || c.email}</span>
                            </div>
                          </td>
                          <td>{c.category}</td>
                          <td className="location-cell">{c.location}</td>
                          <td>
                            <select
                              value={c.priority}
                              onChange={(e) => handlePriorityChange(c.complaintId, e.target.value)}
                              className={`inline-select priority-${c.priority.toLowerCase()}`}
                            >
                              <option value="Low">Low</option>
                              <option value="Medium">Medium</option>
                              <option value="High">High</option>
                            </select>
                          </td>
                          <td>
                            <select
                              value={c.status}
                              onChange={(e) => handleStatusChange(c.complaintId, e.target.value)}
                              className={`inline-select ${getStatusClass(c.status)}`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Reviewing">Reviewing</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Resolved">Resolved</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </td>
                          <td className="date-cell">{formatDate(c.createdAt)}</td>
                          <td>
                            <div className="action-buttons">
                              <button className="btn-view" onClick={() => setSelectedComplaint(c)} title="View Details">👁️</button>
                              <button className="btn-delete" onClick={() => handleDelete(c.complaintId)} title="Delete">🗑️</button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {activeTab === 'Users' && (
          <div className="tab-content fade-in">
            <div className="complaints-section">
              <div className="section-header">
                <h3>Registered Users <span className="count-badge">{users.length}</span></h3>
              </div>
              <div className="table-container">
                <table className="complaints-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Complaints</th>
                      <th>Joined</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 ? (
                      <tr><td colSpan="7" className="empty-row">No users found</td></tr>
                    ) : (
                      users.map((u) => (
                        <tr key={u._id}>
                          <td><span className="user-name">{u.name}</span></td>
                          <td>{u.email}</td>
                          <td>{u.phone}</td>
                          <td><span className="count-badge">{u.complaintCount || 0}</span></td>
                          <td className="date-cell">{formatDate(u.createdAt)}</td>
                          <td>
                            <span className={`status-badge ${u.isActive ? 'status-resolved' : 'status-rejected'}`}>
                              {u.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td>
                            <button
                              className={`btn-toggle ${u.isActive ? 'btn-deactivate' : 'btn-activate'}`}
                              onClick={() => handleToggleUser(u._id)}
                            >
                              {u.isActive ? 'Deactivate' : 'Activate'}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ANALYTICS TAB */}
        {activeTab === 'Analytics' && (
          <div className="tab-content fade-in">
            <div className="analytics-grid">
              <div className="analytics-card">
                <h3>Complaints by Category</h3>
                {stats?.categoryStats?.map((item, i) => {
                  const pct = stats.totalComplaints > 0 ? Math.round((item.count / stats.totalComplaints) * 100) : 0;
                  return (
                    <div key={i} className="bar-item">
                      <div className="bar-label"><span>{item.category}</span><span>{item.count}</span></div>
                      <div className="bar-track"><div className="bar-fill" style={{ width: `${pct}%` }}></div></div>
                    </div>
                  );
                })}
              </div>

              <div className="analytics-card">
                <h3>Status Distribution</h3>
                <div className="donut-stats">
                  {[
                    { label: 'Pending',     value: stats?.pendingComplaints || 0,     color: '#F59E0B' },
                    { label: 'Reviewing',   value: stats?.reviewingComplaints || 0,   color: '#3B82F6' },
                    { label: 'In Progress', value: stats?.inProgressComplaints || 0,  color: '#8B5CF6' },
                    { label: 'Resolved',    value: stats?.resolvedComplaints || 0,    color: '#10B981' },
                    { label: 'Rejected',    value: stats?.rejectedComplaints || 0,    color: '#EF4444' }
                  ].map((item, i) => (
                    <div key={i} className="donut-item">
                      <div className="donut-color" style={{ background: item.color }}></div>
                      <span className="donut-label">{item.label}</span>
                      <span className="donut-value">{item.value}</span>
                    </div>
                  ))}
                </div>
                <div className="resolution-rate">
                  <div className="rate-circle">
                    <span className="rate-number">
                      {stats?.totalComplaints > 0
                        ? Math.round((stats.resolvedComplaints / stats.totalComplaints) * 100)
                        : 0}%
                    </span>
                    <span className="rate-label">Resolution Rate</span>
                  </div>
                </div>
              </div>

              <div className="analytics-card">
                <h3>Priority Breakdown</h3>
                {[
                  { label: 'High', color: '#EF4444' },
                  { label: 'Medium', color: '#F59E0B' },
                  { label: 'Low', color: '#10B981' }
                ].map((p, i) => {
                  const item = stats?.priorityStats?.find(s => s.priority === p.label);
                  const count = item?.count || 0;
                  const pct = stats?.totalComplaints > 0 ? Math.round((count / stats.totalComplaints) * 100) : 0;
                  return (
                    <div key={i} className="bar-item">
                      <div className="bar-label">
                        <span style={{ color: p.color, fontWeight: 600 }}>{p.label}</span>
                        <span>{count}</span>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${pct}%`, background: p.color }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="analytics-card">
                <h3>Recent Complaints</h3>
                {stats?.recentComplaints?.map((c, i) => (
                  <div key={i} className="recent-item">
                    <div className="recent-info">
                      <span className="recent-id">{c.complaintId}</span>
                      <span className="recent-cat">{c.category}</span>
                    </div>
                    <span className={`status-badge ${getStatusClass(c.status)}`}>{c.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── RESOLVE PROOF MODAL ── */}
        {resolveModal && (
          <div className="modal-overlay" onClick={() => setResolveModal(null)}>
            <div className="modal-content resolve-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>✅ Mark as Resolved</h2>
                <button className="modal-close" onClick={() => setResolveModal(null)}>×</button>
              </div>
              <div className="modal-body">
                <p className="resolve-info">
                  Upload a photo as proof that the issue has been resolved. This will be visible to the citizen.
                </p>

                <div className="proof-upload-area" onClick={() => fileInputRef.current.click()}>
                  {proofPreview ? (
                    <img src={proofPreview} alt="Proof preview" className="proof-preview-img" />
                  ) : (
                    <div className="proof-placeholder">
                      <span className="proof-upload-icon">📷</span>
                      <p>Click to upload proof photo</p>
                      <span className="proof-hint">JPG, PNG — max 5MB</span>
                    </div>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleProofFileChange}
                />

                {proofPreview && (
                  <button className="btn-change-photo" onClick={() => fileInputRef.current.click()}>
                    🔄 Change Photo
                  </button>
                )}

                <div className="form-group" style={{ marginTop: '1rem' }}>
                  <label className="form-label">Caption (optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Road repaired and resurfaced"
                    value={proofCaption}
                    onChange={(e) => setProofCaption(e.target.value)}
                  />
                </div>

                <div className="resolve-actions">
                  <button className="btn btn-outline-cancel" onClick={() => setResolveModal(null)}>
                    Cancel
                  </button>
                  <button
                    className="btn btn-resolve"
                    onClick={handleResolveSubmit}
                    disabled={resolving || !proofImage}
                  >
                    {resolving ? '⏳ Saving...' : '✅ Confirm Resolved'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── COMPLAINT DETAIL MODAL ── */}
        {selectedComplaint && (
          <div className="modal-overlay" onClick={() => setSelectedComplaint(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Complaint Details</h2>
                <button className="modal-close" onClick={() => setSelectedComplaint(null)}>×</button>
              </div>
              <div className="modal-body">
                <div className="detail-grid-modal">
                  {[
                    ['Complaint ID', selectedComplaint.complaintId],
                    ['User', selectedComplaint.user?.name || selectedComplaint.name],
                    ['Email', selectedComplaint.user?.email || selectedComplaint.email],
                    ['Phone', selectedComplaint.phone],
                    ['Category', selectedComplaint.category],
                    ['Location', selectedComplaint.location],
                    ['Submitted', formatDate(selectedComplaint.createdAt)],
                    ['Assigned Officer', selectedComplaint.assignedOfficer || 'Not assigned']
                  ].map(([label, value]) => (
                    <div key={label} className="detail-item-modal">
                      <label>{label}</label>
                      <span>{value}</span>
                    </div>
                  ))}
                  <div className="detail-item-modal">
                    <label>Priority</label>
                    <PriorityBadge priority={selectedComplaint.priority} />
                  </div>
                  <div className="detail-item-modal">
                    <label>Status</label>
                    <span className={`status-badge ${getStatusClass(selectedComplaint.status)}`}>
                      {selectedComplaint.status}
                    </span>
                  </div>
                </div>

                <div className="detail-description-modal">
                  <label>Description</label>
                  <p>{selectedComplaint.description}</p>
                </div>

                {selectedComplaint.resolutionProof?.url && (
                  <div className="resolution-proof-section">
                    <label>Resolution Proof</label>
                    <img
                      src={selectedComplaint.resolutionProof.url}
                      alt="Resolution proof"
                      className="resolution-proof-img"
                    />
                    {selectedComplaint.resolutionProof.caption && (
                      <p className="proof-caption">{selectedComplaint.resolutionProof.caption}</p>
                    )}
                  </div>
                )}

                {selectedComplaint.rating && (
                  <div className="detail-item-modal" style={{ marginTop: '1rem' }}>
                    <label>User Rating</label>
                    <span>{'⭐'.repeat(selectedComplaint.rating)} ({selectedComplaint.rating}/5)</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
